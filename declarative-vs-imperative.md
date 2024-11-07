**Imperative programming** your code shows exactly how to do what you want to happen.

```js
const button = document.createElement('button');
button.className = 'btn';
button.textContent = 'Click me';
button.addEventListener('click', () => {
  button.textContent = 'Clicked!';
  button.className = 'btn-clicked';
});
document.body.appendChild(button);
```

**declarative programming** is when your code shows what you want to happen.
```js
function Button() {
  const [isClicked, setIsClicked] = useState(false);
  
  return (
    <button 
      className={isClicked ? 'btn-clicked' : 'btn'}
      onClick={() => setIsClicked(true)}
    >
      {isClicked ? 'Clicked!' : 'Click me'}
    </button>
  );
}
```
