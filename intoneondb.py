import pandas as pd
import psycopg2
from datetime import datetime
import numpy as np
import os
import urllib.parse

# Define the file path with the full path you provided
FILE_PATH = r"C:\Users\Remx\Desktop\history.csv"

# Check if file exists
if not os.path.exists(FILE_PATH):
    print(f"Error: File '{FILE_PATH}' not found!")
    print("Current working directory:", os.getcwd())
    exit(1)

# Read the CSV file with proper encoding
try:
    df = pd.read_csv(FILE_PATH, encoding='utf-8')
    print("File read successfully with UTF-8 encoding")
except UnicodeDecodeError:
    try:
        df = pd.read_csv(FILE_PATH, encoding='latin-1')
        print("File read successfully with Latin-1 encoding")
    except Exception as e:
        print(f"Error reading file: {e}")
        exit(1)
except Exception as e:
    print(f"Error reading file: {e}")
    exit(1)

# Display basic info about the data
print("Original data shape:", df.shape)
print("Columns:", df.columns.tolist())
print("\nFirst few rows:")
print(df.head(10))

# Improved date conversion function
def convert_date(date_val):
    if pd.isna(date_val):
        return None
    try:
        # Handle Excel serial dates (like 45475, 45476, etc.)
        if isinstance(date_val, (int, float)) and date_val > 25569:  # Excel start date
            # Excel dates are number of days since 1899-12-30
            return pd.Timestamp('1899-12-30') + pd.Timedelta(days=float(date_val))
        # Handle string dates
        elif isinstance(date_val, str):
            # Try different date formats
            for fmt in ['%d/%m/%Y', '%m/%d/%Y', '%Y-%m-%d', '%d-%m-%Y']:
                try:
                    return datetime.strptime(date_val, fmt)
                except ValueError:
                    continue
            return pd.to_datetime(date_val, errors='coerce')
        else:
            return None
    except:
        return None

# Data cleaning function
def clean_data(df):
    # Create a copy to avoid modifying the original
    cleaned_df = df.copy()
    
    # Clean column names (remove trailing spaces)
    cleaned_df.columns = cleaned_df.columns.str.strip()
    
    # Fill forward the job order information for rows that are continuations
    columns_to_fill = ['DATE', 'Location', 'Job order number', 'Kilometer Or Hour', 
                      'EQUIPMENT', 'OWNER', 'Plate /Serial Number', 'Service/Repair Work Done']
    
    for col in columns_to_fill:
        # Use ffill() instead of fillna(method='ffill')
        cleaned_df[col] = cleaned_df[col].ffill()
    
    # Apply date conversion
    cleaned_df['DATE'] = cleaned_df['DATE'].apply(convert_date)
    
    # Clean numeric columns - use correct column names after stripping
    numeric_columns = ['QTY', 'Unit Cost', 'Total cost of Unit']
    for col in numeric_columns:
        cleaned_df[col] = pd.to_numeric(cleaned_df[col], errors='coerce').fillna(0)
    
    # Clean text columns
    text_columns = ['Service/Repair Work Done', 'Replaced Item description', 
                   'Replaced Part number', 'Unit', 'status']
    for col in text_columns:
        cleaned_df[col] = cleaned_df[col].fillna('').astype(str)
    
    # Remove completely empty rows
    cleaned_df = cleaned_df.dropna(how='all')
    
    return cleaned_df

# Clean the data
cleaned_data = clean_data(df)
print(f"\nCleaned data shape: {cleaned_data.shape}")

# Display sample of cleaned data with actual dates
print("\nSample of cleaned data:")
sample_data = cleaned_data[['DATE', 'Job order number', 'EQUIPMENT', 'Service/Repair Work Done', 'Replaced Item description']].head(15).copy()
sample_data['DATE'] = sample_data['DATE'].apply(lambda x: x.strftime('%Y-%m-%d') if pd.notna(x) else 'NaT')
print(sample_data)

# Database connection function for Neon PostgreSQL
def get_db_connection():
    # Your Neon PostgreSQL connection string
    connection_string = "postgresql://neondb_owner:npg_PVjxhHZoiL81@ep-calm-thunder-adfnqvds-pooler.c-2.us-east-1.aws.neon.tech/eec?sslmode=require&channel_binding=require"
    
    return psycopg2.connect(connection_string)

# Test database connection
def test_db_connection():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT version();")
        db_version = cursor.fetchone()
        print(f"Database connection successful! PostgreSQL version: {db_version[0]}")
        
        # Test if tables exist and check column structure
        cursor.execute("""
            SELECT column_name, data_type, is_generated
            FROM information_schema.columns 
            WHERE table_schema = 'public' 
            AND table_name = 'replaced_items'
            ORDER BY ordinal_position;
        """)
        columns = cursor.fetchall()
        print(f"Replaced_items table columns:")
        for col in columns:
            print(f"  {col[0]} ({col[1]}) - Generated: {col[2]}")
        
        cursor.close()
        conn.close()
        return True
    except Exception as e:
        print(f"Database connection failed: {e}")
        return False

# Insert data into database
def insert_data_to_db(cleaned_df):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # First, insert into job_orders table
        job_orders_inserted = set()
        job_order_count = 0
        
        # Get unique job orders
        unique_job_orders = cleaned_df[['DATE', 'Location', 'Job order number', 'Kilometer Or Hour', 
                                      'EQUIPMENT', 'OWNER', 'Plate /Serial Number', 'Service/Repair Work Done', 'status']].drop_duplicates(subset=['Job order number'])
        
        print(f"Found {len(unique_job_orders)} unique job orders to insert")
        
        for index, row in unique_job_orders.iterrows():
            job_order_number = str(row['Job order number']).strip()
            
            # Skip if job order number is empty
            if not job_order_number or job_order_number == 'nan':
                continue
                
            try:
                # Insert job order (date can be NULL now)
                cursor.execute("""
                    INSERT INTO job_orders 
                    (date, location, job_order_number, kilometer_or_hour, equipment, 
                     owner, plate_serial_number, service_repair_work_done, status)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON CONFLICT (job_order_number) DO NOTHING
                """, (
                    row['DATE'] if pd.notna(row['DATE']) else None,
                    str(row['Location']).strip() if pd.notna(row['Location']) else None,
                    job_order_number,
                    str(row['Kilometer Or Hour']).strip() if pd.notna(row['Kilometer Or Hour']) else None,
                    str(row['EQUIPMENT']).strip() if pd.notna(row['EQUIPMENT']) else None,
                    str(row['OWNER']).strip() if pd.notna(row['OWNER']) else None,
                    str(row['Plate /Serial Number']).strip() if pd.notna(row['Plate /Serial Number']) else None,
                    str(row['Service/Repair Work Done']).strip(),
                    str(row['status']).strip()
                ))
                
                job_order_count += 1
                job_orders_inserted.add(job_order_number)
                
            except Exception as e:
                print(f"Error inserting job order {job_order_number}: {e}")
                continue
        
        print(f"Successfully inserted {job_order_count} job orders")
        
        # Now insert into replaced_items table - WITHOUT total_cost since it's generated
        replaced_items_count = 0
        
        for index, row in cleaned_df.iterrows():
            job_order_number = str(row['Job order number']).strip()
            replaced_item = str(row['Replaced Item description']).strip()
            
            # Skip if no replaced item or no job order number or invalid values
            if (not replaced_item or not job_order_number or 
                replaced_item == 'nan' or job_order_number == 'nan' or
                replaced_item == '' or replaced_item == '*'):
                continue
            
            # Skip if quantity is 0 and no meaningful replaced item description
            if row['QTY'] == 0 and not replaced_item.strip():
                continue
            
            try:
                # Insert replaced item WITHOUT total_cost (it will be generated automatically)
                cursor.execute("""
                    INSERT INTO replaced_items 
                    (job_order_number, replaced_item_description, replaced_part_number, 
                     replaced_unit, qty, unit_cost)
                    VALUES (%s, %s, %s, %s, %s, %s)
                """, (
                    job_order_number,
                    replaced_item,
                    str(row['Replaced Part number']).strip() if pd.notna(row['Replaced Part number']) and str(row['Replaced Part number']).strip() != 'nan' else None,
                    str(row['Unit']).strip() if pd.notna(row['Unit']) and str(row['Unit']).strip() != 'nan' else None,
                    int(row['QTY']) if pd.notna(row['QTY']) and row['QTY'] > 0 else 1,
                    float(row['Unit Cost']) if pd.notna(row['Unit Cost']) and row['Unit Cost'] > 0 else 0.0
                ))
                
                replaced_items_count += 1
                
                # Show progress for large datasets
                if replaced_items_count % 50 == 0:
                    print(f"Inserted {replaced_items_count} replaced items...")
                    
            except Exception as e:
                print(f"Error inserting replaced item for job order {job_order_number}: {e}")
                # Don't continue the loop if there's an error - stop and show the error
                conn.rollback()
                cursor.close()
                conn.close()
                raise
        
        print(f"Successfully inserted {replaced_items_count} replaced items")
        
        # Commit the transaction
        conn.commit()
        print("Data insertion completed successfully!")
        
    except Exception as e:
        conn.rollback()
        print(f"Error inserting data: {e}")
        raise
    finally:
        cursor.close()
        conn.close()

# Data validation and analysis
def analyze_data(cleaned_df):
    print("\n=== DATA ANALYSIS ===")
    
    # Count unique job orders
    unique_job_orders = cleaned_df['Job order number'].nunique()
    print(f"Unique job orders: {unique_job_orders}")
    
    # Count rows with replaced items
    replaced_items_count = cleaned_df[
        (cleaned_df['Replaced Item description'] != '') & 
        (cleaned_df['Replaced Item description'] != 'nan') &
        (cleaned_df['Replaced Item description'] != '*')
    ].shape[0]
    print(f"Rows with replaced items: {replaced_items_count}")
    
    # Show distribution by equipment type
    equipment_counts = cleaned_df['EQUIPMENT'].value_counts().head(10)
    print(f"\nTop 10 equipment types:")
    for equipment, count in equipment_counts.items():
        print(f"  {equipment}: {count}")
    
    # Show distribution by owner
    owner_counts = cleaned_df['OWNER'].value_counts()
    print(f"\nDistribution by owner:")
    for owner, count in owner_counts.items():
        print(f"  {owner}: {count}")
    
    # Show date range
    valid_dates = cleaned_df['DATE'].dropna()
    if not valid_dates.empty:
        print(f"\nDate range: {valid_dates.min()} to {valid_dates.max()}")
    
    # Count valid dates
    valid_date_count = cleaned_df['DATE'].notna().sum()
    print(f"Rows with valid dates: {valid_date_count}/{len(cleaned_df)}")

# Run the analysis
analyze_data(cleaned_data)

# Save cleaned data to a new CSV for verification
cleaned_data.to_csv('cleaned_history.csv', index=False)
print("\nCleaned data saved to 'cleaned_history.csv'")

# Test database connection first
if test_db_connection():
    # Ask user if they want to insert data
    response = input("\nDo you want to insert data into the database? (yes/no): ")
    if response.lower() in ['yes', 'y']:
        print("Inserting data into database...")
        insert_data_to_db(cleaned_data)
        
        # Verify the data was inserted
        print("\nVerifying data insertion...")
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT COUNT(*) FROM job_orders")
        job_count = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) FROM replaced_items")
        item_count = cursor.fetchone()[0]
        
        # Check if total_cost is being calculated automatically
        cursor.execute("""
            SELECT job_order_number, replaced_item_description, qty, unit_cost, total_cost
            FROM replaced_items 
            LIMIT 5
        """)
        sample_items = cursor.fetchall()
        
        print(f"Verification - Job orders in database: {job_count}")
        print(f"Verification - Replaced items in database: {item_count}")
        print(f"\nSample replaced items with auto-calculated total_cost:")
        for item in sample_items:
            print(f"  {item[0]}: {item[1]} - Qty: {item[2]}, Unit Cost: {item[3]}, Total: {item[4]}")
        
        cursor.close()
        conn.close()
        
    else:
        print("Data insertion skipped.")
else:
    print("Cannot insert data due to database connection issues.")

print("\nScript execution completed.")