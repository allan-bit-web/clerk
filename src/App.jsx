import  { Routes,Route } from 'react-router-dom'
import { SignIn,SignUp,UserButton,SignedIn,SignedOut,RedirectToSignIn} from '@clerk/clerk-react'

function ProtectedRoute({children}){
  return(
    <SignedIn>{children}</SignedIn> || <RedirectToSignIn/>
  )
}

export default function App(){
  return(   
    <div className='min-h-screen bg-gray-600 p-4'>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/sign-in' element={
           <div className='flex items-center justify-center min-h-screen'>
            <SignIn routing='path' path='/sign-in' afterSignInUrl="/dashboard" />
          </div>}/>
        <Route path='/sign-up' element={
          <div className='flex items-center justify-center min-h-screen'>
            <SignUp routing='path' path='/sign-up' afterSignUpUrl="/dashboard"/>
          </div>
        }/>
        <Route 
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

    </div>  
  )
}

function Home(){
  return(
     <div className='text-center mt-10'>
      <h1 className='text-3xl font-bold'>Welcome to kinus shopping center</h1>
        <div className='mt-4 space-x-4'>
          <a href="/sign-in" className='px-4 py-2 bg-blue-600 text-white rounded'>Sign In</a>
          <a href="/sign-up" className='px-4 py-2 bg-green-600 text-white rounded'>Get started for free</a>
  
        </div>
     </div>
  )
}

function Dashboard(){
  return(
    <div className='text-center mt-10'>
      <h2 className='text-2xl font-semibold'>Dashboard</h2>
      <p className='text-gray-800 mt-2 '>You are signed in</p>
      <div className='mt-4 '>
        <UserButton afterSignOutUrl='/'/>
      </div>
    </div>
  )
}