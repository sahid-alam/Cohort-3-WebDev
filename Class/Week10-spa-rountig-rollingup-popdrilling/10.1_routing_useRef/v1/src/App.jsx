// install react router dom
// and import thse things
import { BrowserRouter , Routes, Route, Link, useNavigate, redirect, Outlet } from 'react-router-dom' //HashRouter

// two ways or reason to route
// user clicks then Link
// some times auto redirect then use the useNavigate hoom
function App() {
  // try to make an array of objects for the routes and then render them using for loop
  return <>
    {/* naive approch */}
    {/* <a href="/">Allen</a>
    <a href="/neet/online-coaching-class-11">Class 11</a>
    <a href="/neet/online-coaching-class-12">Class 12</a> */}

    {/* use Link from react router dom to do this */}

    {/* whatever is written inside BrowserRouter is rendered conditionally, above it if anything written, it will be visible in all the pages */}
    <BrowserRouter>
      {/* you cant use this Link outside the browser router */}
      {/*
      <Link to="/">Allen</Link>
      <Link to="/neet/online-coaching-class-11">Class 11</Link>
      <Link to="/neet/online-coaching-class-12">Class 12</Link>
      moving them to the layout; */}

      <Routes>
        {/* first of all Layout will be rendered */}
        <Route path='/' element={<Layout />}>
          {/* for this route please render the Class11Program component */}
          <Route path='/neet/online-coaching-class-11' element={<Class11Program />} />
          <Route path='/neet/online-coaching-class-12' element={<Class12Program />} />
          <Route path='/' element={<Landing />}/>
          {/* in case of any random route, show the error page */}
          <Route path='*' element={<ErrorPage />}/>
          {/* star shows that if the routes are not from the above one then go to this route */}
        </Route>

      </Routes>
    </BrowserRouter>
  </>
}

function Layout(){
  return <div style={{height: "100vh", backgroundColor: "orchid"}}>
  {/* in Layout render header section will be render */}
    <Header />
    <br />
    {/* then wherever you written the Oulter their inside Layout Route s will be rendered */}

    <div style={{height: "90vh", backgroundColor: "wheat"}}>
      <Outlet />
    </div>
    {/* then the footer will be rendered */}
    footer
  </div>
}

function Header () {
  return <div>
    <Link to="/">Allen</Link>
    <Link to="/neet/online-coaching-class-11">Class 11</Link>
    <Link to="/neet/online-coaching-class-12">Class 12</Link>
  </div>
}

function ErrorPage(){
  return <>
  sorry page not found
  </>
}

function Landing(){
  return <>
      Welcome to allen
  </>
}

function Class11Program() {
  return <>
      NEET programs for Class 11th
  </>
}

function Class12Program() {
  const navigate = useNavigate(); // call it to get a variable called navigate, it returns a hook navigate
  function redirect(){
    navigate("/")
  }
  return <>
      NEET programs for Class 12th
      <button onClick={redirect}>Home</button>
      {/* alt: it can be done by wrapping the button inside Link  */}
  </>
}

export default App
