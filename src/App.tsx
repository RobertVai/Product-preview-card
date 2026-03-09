import "./App.css";

function App() {
  return (
    <div className="pageWrapper">
      <div className="card">
        <div className="imageBlock">
          <img src="images\image-product-desktop.jpg" alt="" />
        </div>
        <div className="textBlock">
          <p>PERFUME</p>
          <h1>Gabrielle Essence Eau De Parfum</h1>
          <p className="perfumeInfo">
            A floral, solar and voluptuos interpretation composed by Olivier
            Polge, Perfumer-Creator for the House of CHANEL
          </p>

          <div className="price">
            <h2>$149.99</h2> <p className="oldPrice">$169.99</p>
          </div>
          <button className="addButton">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default App;
