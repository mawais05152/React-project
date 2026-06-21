import logo from './logo.svg';
import './App.css';
import {Header} from './Header';
import { blog } from './Data/blog';
import Footer from './Footer';
import { Row, Col, Container } from 'react-bootstrap';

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
      <Header email="user@example.com"/>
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
      
    </div>
  );
}

export default App; 

function Card() {
  return (
    <div className="carditems" style={{width: "18rem"}}>
      <img src="..." className="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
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