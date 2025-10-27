import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import PedidoForm from './components/PedidoForm';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact>
            <h1>Welcome to Sigas IA</h1>
          </Route>
          <Route path="/pedido" component={PedidoForm} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;