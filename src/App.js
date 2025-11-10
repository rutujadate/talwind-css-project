
import './App.css';

function App() {
  return (
    <div className="flex  md:flex-row justify-center items-center min-h-screen bg-gray-100">
      {/* Left Section */}
      <div className="text-center md:text-left md:w-1/3 mb-20 md:mb-0 px-6">
        <h1 className="text-6xl text-blue-600 font-bold mb-4">facebook</h1>
        <div className="text-2xl text-gray-700">Connect with friends and the world around you on facebook </div>
      </div>

      {/* Right Section */}
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <div className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Email or phone number"
            className="border border-gray-300 rounded-md p-3" />
          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-md p-3 " />
          <button className="bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 " >Log In</button>

          <a href="#" className="text-blue-600 text-sm text-center hover:underline">Forgotten password?</a>

          <div className="border border-gray-300 my-3"></div>

          <button className="bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition">Create New Account</button>
        </div>
      </div>
    </div>
  )
}
export default App;

