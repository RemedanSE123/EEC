// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'

// export function middleware(request: NextRequest) {
//   // Check if user is logged in for protected routes
//   const session = request.cookies.get('user_session')
//   const { pathname } = request.nextUrl

//   // Protected routes that require authentication
//   const protectedRoutes = ['/dashboard', '/profile', '/admin']

//   // Check if the current route is protected
//   const isProtectedRoute = protectedRoutes.some(route => 
//     pathname.startsWith(route)
//   )

//   if (isProtectedRoute && !session) {
//     // Redirect to login if no session
//     return NextResponse.redirect(new URL('/sign-in', request.url))
//   }

//   // If user is logged in and tries to access auth pages, redirect to dashboard
//   const authRoutes = ['/sign-in', '/sign-up']
//   if (authRoutes.includes(pathname) && session) {
//     return NextResponse.redirect(new URL('/dashboard', request.url))
//   }

//   return NextResponse.next()
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api (API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      * - public folder
//      */
//     '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
//   ],
// }