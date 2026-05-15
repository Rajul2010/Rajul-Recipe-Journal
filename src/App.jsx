import Header from "./components/Header.jsx";
import RecipeCard from "./components/RecipeCard.jsx";
import data from "./data.js";

export default function App() {
  const recipeComponent = data.map((recipe) => {
    return <RecipeCard key={recipe.id} {...recipe} />;
  });
  return (
    <>
      <Header />
      <main>{recipeComponent}</main>
    </>
  );
}
