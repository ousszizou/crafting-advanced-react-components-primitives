```js
// Usage
const Button = ({ className, ...props }) => (
  <button className={className} {...props} />
);

<Slot className="text-red-500 font-bold">
  <Button 
    onClick={() => console.log("Clicked!")} 
    className="text-blue-700 bg-blue-200"
  >
    Click me
  </Button>
</Slot>

// Output
<button 
  onClick={() => console.log("Clicked!")} 
  className="text-blue-700 bg-blue-200 font-bold"
>
  Click me
</button>
```
