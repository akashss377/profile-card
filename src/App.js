import './App.css'
import image from './images/alin jose.png'

function App(){
  const name = 'Alin Jose'
  const desription = ' i am a super star , Actor , Youtuber from kerala '
  return(
    <div className='container d-flex justify-content-center align-items-center vh-100'>
      <div style={{
         border: "2px solid black",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          width: "350px",
          textAlign: "center",
          borderRadius: "10px"
      }}>
        <h2> {name} </h2>
        <p>{desription} </p>
        <img src={image} alt="Profile"
          width="200"
          height="200" />
           <br /><br />
           <img src='https://img.magnific.com/free-vector/superstar-text-effect-editable-cartoon-comic-customizable-font-style_314614-3960.jpg' width="200"
          height="200" />


      </div>
    </div>
  )
}
 export default App;
