import pandas as pd
from datetime import datetime, timedelta
import psycopg2
import os

# Specify the full path to the CSV file
csv_file_path = r'C:\Users\Remx\Desktop\todb MR.csv'

# Check if the CSV file exists
if not os.path.exists(csv_file_path):
    raise FileNotFoundError(f"CSV file not found at: {csv_file_path}")

# Read the CSV
try:
    df = pd.read_csv(csv_file_path, encoding='utf-8')
except UnicodeDecodeError:
    df = pd.read_csv(csv_file_path, encoding='latin1')

# Clean column names (remove extra spaces)
df.columns = df.columns.str.strip()

# Fill forward missing values for continuation rows
df['Job order number'] = df['Job order number'].ffill()
df['DATE'] = df['DATE'].ffill()
df['Kilometer Or Hour'] = df['Kilometer Or Hour'].ffill()
df['EQUIPMENT'] = df['EQUIPMENT'].ffill()
df['OWNER'] = df['OWNER'].ffill()
df['Plate /Serial Number'] = df['Plate /Serial Number'].ffill()
df['Service/Repair Work Done'] = df['Service/Repair Work Done'].ffill()
df['Status'] = df['Status'].ffill()

# Function to convert Excel date or text date
def convert_date(date_str):
    try:
        if isinstance(date_str, (int, float)) or (isinstance(date_str, str) and date_str.replace('.', '', 1).isdigit()):
            excel_date = float(date_str)
            base_date = datetime(1899, 12, 30)
            return (base_date + timedelta(days=excel_date)).strftime('%Y-%m-%d')
        elif isinstance(date_str, str) and '/' in date_str:
            return datetime.strptime(date_str, '%d/%m/%Y').strftime('%Y-%m-%d')
        else:
            return None
    except:
        return None

# Convert dates
df['DATE'] = df['DATE'].apply(convert_date)

# Validate dates
if df['DATE'].isnull().any():
    raise ValueError("Some dates could not be converted. Check the 'DATE' column in the CSV.")

# Create job_orders dataframe (one row per job order)
job_orders_df = df.groupby('Job order number').agg({
    'DATE': 'first',
    'Kilometer Or Hour': 'first',
    'EQUIPMENT': 'first',
    'OWNER': 'first',
    'Plate /Serial Number': 'first',
    'Service/Repair Work Done': 'first',
    'Status': 'first'
}).reset_index()

# Assign continuous S.No (1, 2, 3, ...)
job_orders_df['s_no'] = range(1, len(job_orders_df) + 1)

# Reorder columns
job_orders_df = job_orders_df[['s_no', 'Job order number', 'DATE', 'Kilometer Or Hour', 
                               'EQUIPMENT', 'OWNER', 'Plate /Serial Number', 
                               'Service/Repair Work Done', 'Status']]

job_orders_df.columns = ['s_no', 'job_order_number', 'date', 'kilometer_or_hour', 
                         'equipment', 'owner', 'plate_serial_number', 
                         'service_repair_work_done', 'status']

# Validate uniqueness of Job order number
if job_orders_df['job_order_number'].duplicated().any():
    duplicates = job_orders_df[job_orders_df['job_order_number'].duplicated(keep=False)][['s_no', 'job_order_number']]
    raise ValueError(f"Duplicate Job order number values found. Check these:\n{duplicates}")

# Verify expected number of job orders
if len(job_orders_df) != 357:
    print(f"Warning: Expected 357 job orders, but found {len(job_orders_df)}")

# Create replaced_items dataframe (one row per replaced item)
replaced_items_df = df[['Job order number', 'Replaced Item description', 
                       'Replaced Part number', 'Replaced Unit', 'QTY', 
                       'Unit Cost']].dropna(subset=['Replaced Item description'])

replaced_items_df.columns = ['job_order_number', 'replaced_item_description', 
                            'replaced_part_number', 'replaced_unit', 'qty', 
                            'unit_cost']

# Save to CSVs
output_dir = r'C:\Users\Remx\Desktop\EEC-Management-System'
job_orders_csv = os.path.join(output_dir, 'job_orders.csv')
replaced_items_csv = os.path.join(output_dir, 'replaced_items.csv')
job_orders_df.to_csv(job_orders_csv, index=False)
replaced_items_df.to_csv(replaced_items_csv, index=False)

# Database connection parameters
db_params = {
    'dbname': 'your_database',
    'user': 'your_username',
    'password': 'your_password',
    'host': 'localhost',
    'port': '5432'
}

# Import into PostgreSQL
try:
    conn = psycopg2.connect(**db_params)
    cursor = conn.cursor()

    # Import job_orders
    with open(job_orders_csv, 'r', encoding='utf-8') as f:
        cursor.copy_expert("COPY job_orders (s_no, date, job_order_number, kilometer_or_hour, equipment, owner, plate_serial_number, service_repair_work_done, status) FROM STDIN WITH CSV HEADER DELIMITER ','", f)

    # Import replaced_items (total_cost is generated automatically)
    with open(replaced_items_csv, 'r', encoding='utf-8') as f:
        cursor.copy_expert("COPY replaced_items (job_order_number, replaced_item_description, replaced_part_number, replaced_unit, qty, unit_cost) FROM STDIN WITH CSV HEADER DELIMITER ','", f)

    conn.commit()
    print("Data imported successfully!")
except Exception as e:
    print(f"Error during import: {str(e)}")
finally:
    cursor.close()
    conn.close()