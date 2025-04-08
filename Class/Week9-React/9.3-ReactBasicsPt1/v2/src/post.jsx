// Create a style object to apply styles to the div element in PostComponent
const style = { width: 200, backgroundColor: "white", borderRadius: 10, borderColor: "grey", borderWidth: 1, padding: 20}

// Create a function component named PostComponent with props to render it in the App component
export function PostComponent({name, subtitle, time, image, description}){
  // return JSX that will be rendered
        // Apply style object to the div element
  return <div style={style}>
    <div style={{display: "flex"}}>
      <img src={image} 
      style={{
        width: 30,
        height: 30,
        borderRadius: 20
        }} />
        <div style={{fontSize: 10, marginLeft: 10}}>
          <b>{name}</b>
          <div>{subtitle}</div>

          {/* to render this div conditionally, put it in curly braces and then put the condition infront */}
          {/* Condition is applied is ..like if time is not equal to undefined then do this or return null...its kind of if else statement */}
          {/* or you  can use ternary operator using null */}
          {time !=undefined && <div style={{display: "flex"}}>
            <div>{time}</div>
            <img src="https://imgs.search.brave.com/HR4XL7q_XpiQSqNwAl17jYkdNBrGw-fKdXxJlCr-uls/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM3/MDc3ODM3Ni9waG90/by9jbG9jay02LW9j/bG9jay5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9VTZKUXI5/UFdPYmVuY2lOMHVj/QkgycXJFeWd5WlY4/VUdDem1UQ1pVRnVE/cz0"
                 style={{ width: 20, height: 15 }}
            />
          </div>}
        </div>
    </div>
    <div style={{fontSize: 12}}>
      {description}
    </div>
  </div>
}
