import { Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './pages/Layout';
import Home from './pages/main/Home';
import About from './pages/main/About';
import Contacts from './pages/main/Contacts';
import NotFound from './pages/main/NotFound';
import Category from './pages/main/Category';
import Recipe from './components/Recipe';

function App() {
  const text = {
    title: "Welcome to TheMealDB",
    description: "Welcome to TheMealDB: An open, crowd-sourced database of recipes from around the world.We offer a free recipe API for anyone wanting to use it,with additional premium features if required."
  }
  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path='/food2' element={<Home />} />
          <Route path='/about' element={<About text={text} />} />
          <Route path='/contacts' element={<Contacts />} />
          <Route path='/category/:name' element={<Category />} />
          <Route path='/meal/:id' element={<Recipe />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
