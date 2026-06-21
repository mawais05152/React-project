//16 videos complete hogi

import logo from './logo.svg';
import './App.css';
import {Header} from './Header';
import { blog } from './Data/blog';
import Footer from './Footer';
import { Row, Col, Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faSearch } from '@fortawesome/free-solid-svg-icons';

let headerinfo = {
  email: 'awais@gmail.com',
  phone:'03056083560'
}
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <Header headerinfo={headerinfo}>
        <img src='/images/logo.jpg' alt="logo"/>
        <h2 className='text-[35px] text-red-900 font-bold'>Hello my name is Awais.</h2>
        <FontAwesomeIcon icon={faWhatsapp} className='text-danger'></FontAwesomeIcon>
        <FontAwesomeIcon icon={faPhone}></FontAwesomeIcon>
        <FontAwesomeIcon icon={faSearch}></FontAwesomeIcon>
      </Header> 
      <Footer/>
      <div className='row'>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Container>
          <Row>
            
              {blog.map((v, i) => (
                <Col lg="3" md="6" key={i}>
                  <Product />
                </Col>
              ))}
          </Row>
        </Container>
      </div>
      <div>
        <Container>
          <Row>
            <Productitem/>
          </Row>
        </Container>
      </div>
      
    </div>
  );
}

export default App; 

let Gosomewhere = ()=>{
  alert("Clik on the button is successfuly");
}

let ShowData = (a,b)=>{
  alert("Data is added successfuly");
  console.log(a+b);
}

function Card() {
  return (
    <div className="carditems" style={{width: "18rem"}}>
      <img src="..." className="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
        <a href="#" className="btn btn-primary mr-2" onClick={Gosomewhere}>Go somewhere</a>
        <a href="#" className="btn btn-info" onClick={()=>ShowData(10,12)}>Show Data</a>
      </div>
    </div>
  );
}
function Product() {
  return (
    <div className="carditems">
      <img src="..." className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  );
}
function Productitem() {
  return (
    <Col lg="3" md="6">
      <div className="awais">
        <h3>Child</h3>
      </div>
    </Col>
  );
}