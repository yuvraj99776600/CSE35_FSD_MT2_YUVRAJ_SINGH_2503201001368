const desktop = [
  { file: "home.png", title: "Product list" },
  { file: "search.png", title: "Search results for phone" },
  { file: "details.png", title: "Product details" },
  { file: "cart.png", title: "Cart with summary" },
];

const mobile = [
  { file: "home-mobile.png", title: "Product list" },
  { file: "details-mobile.png", title: "Product details" },
  { file: "cart-mobile.png", title: "Cart" },
];

function Shot({ file, title }) {
  return (
    <figure className="shot">
      <a href={`/screenshots/${file}`} target="_blank" rel="noreferrer">
        <img src={`/screenshots/${file}`} alt={`${title} screen`} />
      </a>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

function Screenshots() {
  return (
    <>
      <div className="page-heading">
        <h1>Screenshots</h1>
        <span>Click an image to open it full size</span>
      </div>

      <h2>Desktop</h2>
      <div className="shots">
        {desktop.map((shot) => (
          <Shot key={shot.file} {...shot} />
        ))}
      </div>

      <h2>Mobile</h2>
      <div className="shots shots-mobile">
        {mobile.map((shot) => (
          <Shot key={shot.file} {...shot} />
        ))}
      </div>
    </>
  );
}

export default Screenshots;
