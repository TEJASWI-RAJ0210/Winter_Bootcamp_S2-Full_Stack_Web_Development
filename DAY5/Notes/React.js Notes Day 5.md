# React.js Notes: Day 5 (React Basics)

These notes cover everything from Day 5: what React is, setting up a project, JSX, components, props, state, and lists. Read them after class, type every example yourself, and try the practice questions at the end.

## Contents

| Section | Topic |
| --- | --- |
| 1 | What is React and why use it |
| 2 | Setting up a project with Vite |
| 3 | JSX |
| 4 | Components |
| 5 | Props |
| 6 | State with useState |
| 7 | Lists and keys |
| 8 | Conditional rendering |
| 9 | Class project: Product List |

## 1. What is React and Why Use It?

React is a JavaScript library for building user interfaces (the part of a website that users see and use). It was created by Facebook and is used by many big websites.

In plain JavaScript, we have to tell the browser every step: find the element, change the text, add a new item. In React, we describe **how the page should look**, and React updates the screen for us when the data changes.

| Plain JavaScript | React |
| --- | --- |
| We update the page step by step | We change the data, and the page updates itself |
| One big HTML and JS file | Page is made of small reusable pieces (components) |
| Many `getElementById` calls | No need for `getElementById` |

**Think of React like Lego.** A big model is built from small blocks. A web page is built from small components like a navbar, a product card and a footer.

## 2. Setting Up a Project with Vite

Vite is a tool that creates a React project for us and runs it quickly.

**Requirement:** Node.js must be installed. Check with:

```bash
node -v
npm -v
```

**Create and run a project:**

```bash
npm create vite@latest react-basics -- --template react
cd react-basics
npm install
npm run dev
```

When asked, choose **React** and **JavaScript**. After `npm run dev`, open the link shown in the terminal (usually `http://localhost:5173`).

### Project structure

```text
react-basics/
  node_modules/   (installed packages, never edit)
  public/
  src/
    App.jsx       (our main component)
    main.jsx      (connects React to the page)
    index.css     (styles)
  index.html
  package.json
```

- We write most of our code inside the `src` folder.
- `App.jsx` is the main component.
- `main.jsx` tells React to show `App` inside the `<div id='root'>` in `index.html`. We do not need to change it.

### Useful commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs the packages the project needs |
| `npm run dev` | Starts the project on your computer |
| Ctrl + C | Stops the running project in the terminal |

When you save a file, the browser updates automatically.

## 3. JSX

JSX lets us write HTML-like code inside JavaScript.

```jsx
function App() {
  const name = 'Rahul';

  return (
    <div className='container'>
      <h1>Hello {name}!</h1>
      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}

export default App;
```

### JSX rules

1. Return **only one parent element**. Wrap everything inside one `div` (or an empty `<> </>`).
2. Use **`className`** instead of `class`.
3. **Close every tag**: `<img />`, `<input />`, `<br />`.
4. Use **curly braces `{ }`** to write JavaScript inside JSX (variables, calculations, function calls).
5. Attribute names use camelCase: `onClick`, `onChange`.

## 4. Components

A component is a function that returns JSX. It is a reusable piece of the page.

**Two rules:**

- The name must start with a **capital letter** (`Header`, not `header`).
- It must return JSX.

```jsx
function Welcome() {
  return <h2>Welcome to React Bootcamp!</h2>;
}

function App() {
  return (
    <div>
      <Welcome />
      <Welcome />
    </div>
  );
}
```

We use a component like an HTML tag. We write it once and can use it many times.

### Components in separate files

Each component usually lives in its own file inside `src/components`.

```jsx
// src/components/Header.jsx
function Header() {
  return (
    <header>
      <h1>My Shop</h1>
    </header>
  );
}

export default Header;
```

```jsx
// src/App.jsx
import Header from './components/Header';

function App() {
  return (
    <div>
      <Header />
    </div>
  );
}

export default App;
```

- `export default` makes the component available to other files.
- `import` brings it in where we need it.

## 5. Props

Props are the data we pass **into** a component, like the inputs of a function. They let the same component show different content.

```jsx
// Greeting.jsx
function Greeting({ name, city }) {
  return <h2>Hello {name} from {city}!</h2>;
}

export default Greeting;
```

```jsx
// App.jsx
<Greeting name='Rahul' city='Patna' />
<Greeting name='Priya' city='Delhi' />
```

The curly braces in `function Greeting({ name, city })` use destructuring, which we learned in JavaScript. It is the same as writing `props.name` and `props.city`.

### Sending text, numbers and other values

```jsx
<ProductCard name='Pen' price={10} inStock={true} />
```

| What you send | How to write it |
| --- | --- |
| Text | In quotes: `name='Pen'` |
| Number, true or false, array, object, variable | In curly braces: `price={10}` |

If you write `price='10'`, it becomes text, not a number.

### Rules of props

1. Props are **read-only**. A component cannot change the props it receives.
2. Props flow from **parent to child** (top to bottom).
3. Any value can be a prop: text, number, array, object, even a function.

## 6. State with useState

State is data inside a component that can **change over time**. When state changes, React updates the screen.

### Why a normal variable does not work

```jsx
let count = 0;
// count = count + 1 changes the variable, but the screen does NOT update
```

React does not know the variable changed. So we use state.

### useState

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count - 1)}>Minus</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
```

- `useState(0)` creates a state with starting value 0.
- It gives us two things: `count` (the current value) and `setCount` (the function to change it).
- Whenever we call `setCount`, React updates the value and refreshes the screen.

### Rules of state

1. Always change state using the setter function (`setCount`), never directly (`count = 5` is wrong).
2. State can store anything: number, text, true or false, array, object.
3. Each component has its own state. Two `Counter` components do not share the count.
4. Import `useState` from React at the top of the file.

### Example: Like button (true or false state)

```jsx
function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? 'Liked' : 'Like'}
    </button>
  );
}
```

`!liked` flips true to false and false to true.

### Example: Input box (preview)

```jsx
function NameBox() {
  const [name, setName] = useState('');

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello {name}</p>
    </div>
  );
}
```

This is called a controlled input. We will study forms in detail in the next class.

### Props vs state

|  | Props | State |
| --- | --- | --- |
| Where does it come from? | From the parent component | Inside the component itself |
| Can the component change it? | No (read-only) | Yes (using the setter function) |
| Used for | Giving data to a component | Data that changes, such as a count |

## 7. Lists and Keys

To show many items, we use the array `map` method, which we learned in JavaScript.

```jsx
const fruits = ['Apple', 'Banana', 'Mango'];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

- `map` creates one `<li>` for each item in the array.
- Every item in a list needs a **`key`**, a unique value that helps React identify each item.
- Use a unique `id` as the key when you have one.
- If you forget the key, you see a warning in the browser console.

### List of objects

```jsx
const products = [
  { id: 1, name: 'Pen', price: 10 },
  { id: 2, name: 'Notebook', price: 60 },
];

{products.map((product) => (
  <ProductCard key={product.id} name={product.name} price={product.price} />
))}
```

## 8. Conditional Rendering

We can show different things depending on a condition.

**Ternary operator** (this or that):

```jsx
<p>{inStock ? 'In stock' : 'Out of stock'}</p>
```

**AND operator** (show only if true):

```jsx
{inStock && <button>Add to cart</button>}
```

If `inStock` is false, nothing is shown.

## 9. Class Project: Product List

It uses components, props, state, lists and conditional rendering.

**Data** (`src/data/products.js`):

```javascript
const products = [
  { id: 1, name: 'Pen', price: 10, inStock: true },
  { id: 2, name: 'Notebook', price: 60, inStock: true },
  { id: 3, name: 'School Bag', price: 500, inStock: false },
  { id: 4, name: 'Water Bottle', price: 150, inStock: true },
];

export default products;
```

**ProductCard component** (`src/components/ProductCard.jsx`):

```jsx
import { useState } from 'react';

function ProductCard({ name, price, inStock }) {
  const [count, setCount] = useState(0);

  return (
    <div className='card'>
      <h3>{name}</h3>
      <p>Price: Rs. {price}</p>
      <p>{inStock ? 'In stock' : 'Out of stock'}</p>

      {inStock && (
        <div>
          <button onClick={() => setCount(count + 1)}>Add to cart</button>
          <span> In cart: {count}</span>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
```

**App component** (`src/App.jsx`):

```jsx
import ProductCard from './components/ProductCard';
import products from './data/products';

function App() {
  return (
    <div className='container'>
      <h1>My Shop</h1>
      <div className='grid'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
```

**What each part teaches:**

| Part | Concept |
| --- | --- |
| `ProductCard` used 4 times | Reusable component |
| `name`, `price`, `inStock` | Props |
| `count` and `setCount` | State (each card has its own) |
| `products.map(...)` and `key` | Lists and keys |
| `inStock ? ... : ...` and `inStock && ...` | Conditional rendering |



## Practice Questions

1. Create a `Footer` component and show it in `App`.
2. Create a `Greeting` component that takes `name` and `city` as props and shows them. Use it three times with different values.
3. Build a `LikeButton` that changes its text between Like and Liked.
4. Add a **Remove** button to `ProductCard` that reduces the cart count by one (the count should never go below 0).
5. Add one more product to the products array and see it appear on the page.
6. Add a `category` prop to `ProductCard` and display it.
7. Show the total number of products (`products.length`) under the heading.
8. **Challenge:** Rebuild your Day 4 To-Do app in React using a `tasks` array in state.


