import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import CreateProduct from './pages/CreateProduct';
import Cart from './pages/Cart';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <main className="py-8">
          <Switch>
            <Route exact path="/" component={ProductList} />
            <Route path="/products/:id" component={ProductDetails} />
            <Route path="/create" component={CreateProduct} />
            <Route path="/cart" component={Cart} />
            <Route path="/login" component={Login} />
          </Switch>
        </main>
        <footer className="py-8 text-center text-gray-400 text-sm border-t mt-12">
          &copy; {new Date().getFullYear()} Bosta Shop Assignment. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;
