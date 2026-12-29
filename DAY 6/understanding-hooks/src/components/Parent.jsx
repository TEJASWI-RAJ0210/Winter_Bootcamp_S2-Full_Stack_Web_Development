import Child from "./Child";

function Parent() {
  const count = 0;
  return (
    <div>
      <Child count={count} />
    </div>
  );
}

export default Parent;
