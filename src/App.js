import "./App.css"
import MenuApp from "./components/MenuApp"

function App() {
let menuData = [
  {
    menuName: "Dinner",
    menuItems: [
      {
        itemId: 1,
        itemPrice: "15",
        itemName: "Mofongo",
        itemDescription:
          "Mashed fried green plantains mixed together with garlic, salt, and olive oil."

      },
      {
        itemId: 2,
        itemPrice: "13",
        itemName: "Pernil",
        itemDescription:
          "Slow-roasted pork marinated with garlic, oregano, salt, pepper, and citrus juice."
      },
      {
        itemId: 3,
        itemPrice: "10",
        itemName: "Tostones",
        itemDescription:
          "Cripsy slices of twice-fried green plantains. Seasoned with salt and served with mayo-ketchup dipping sauce."
      },
    ]
  },
    {
      menuName: "Dessert",
      menuItems: [
        {
          itemId: 4,
          itemPrice: "13",
          itemName: "Flan",
          itemDescription:
            "Smooth, creamy custard dessert topped with a soft caramel sauce."
        },
        {
          itemId: 5,
          itemPrice: "15",
          itemName: "Tres Leches",
          itemDescription:
            "Light sponge cake soaked in three kinds of milk. Topped with whipped cream and fresh fruit."
        },
        {
          itemId: 6,
          itemPrice: "10",
          itemName: "Tembleque",
          itemDescription:
            "Coconut pudding made from coconut milk, sugar, and cornstarch."
        }
      ]
  }
]
return (
  <div className="App">
    <MenuApp data={menuData} />
  </div>
)
}

export default App;
