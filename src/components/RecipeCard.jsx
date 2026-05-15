export default function RecipeCard(props) {
  const ingredientList = props.ingredients.map((item, index) => {
    return (
      <li key={index}>
        {item}
        {index < props.ingredients.length - 1 ? ", " : "."}
      </li>
    );
  });
  return (
    <article className="recipe">
      <div className="recipe-image">
        <img src={props.image.src} alt={props.image.alt} />
      </div>
      <div className="description">
        <div className="desc-first">
          <h1 className="title">{props.title}</h1>
        </div>
        <div className="desc-second">
          <p className="country">📌{props.country}</p>
          <p className="cook-time">🕒{props.cookTime}</p>
          <p className="IsVeg" style={{ color: props.vegetarian && "green" }}>
            {props.vegetarian && "🌱 Vegetarian"}
          </p>
        </div>
        <div className="desc-third">{props.description}</div>
        <div className="desc-forth">
          <div className="ingredients">
            <span>Ingredients:</span>
            <li className="ingredients-list">{ingredientList}</li>
          </div>
        </div>
      </div>
      <div className="click-buttons">
        <p
          className="difficulty"
          style={{
            color:
              props.difficulty === "Easy"
                ? "green"
                : props.difficulty === "Medium"
                  ? "orange"
                  : "red",
          }}
        >
          {props.difficulty === "Easy" && "🔥 Easy"}
          {props.difficulty === "Medium" && "🔥🔥 Medium"}
          {props.difficulty === "Difficult" && "🔥🔥🔥 Difficult"}
        </p>
        <button className="recipe-link">
          <a href={props.recipeLink}>View Recipe ↗</a>
        </button>
      </div>
    </article>
  );
}
