import React from "react";

export default function ShopSweetieKakes() {
  const products = [
    { title: "Custom Cupcakes", price: "$25+", img: "0b831a726c6a376267e77ddc27aa89e7_2.jpeg" },
    { title: "Banana Pudding Cupcakes", price: "$30+", img: "8e23dc199699e2ded648f19f24cf3019_7.jpeg" },
    { title: "Dessert Cups", price: "$35+", img: "0c4ffc9b0a19be322c3042e0aeb3a16e_0.jpeg" },
    { title: "Birthday Boxes", price: "$45+", img: "2eee27c22ef4bd721ffdf018f87861ab_2.jpeg" },
    { title: "Gourmet Treats", price: "$40+", img: "3b77c5deac76070950dba8f87e16991f_1.jpeg" },
    { title: "Strawberry Crunch", price: "$35+", img: "6c9a49f1473e0e1c032d1b9607c284c7_3.jpeg" },
    { title: "Cake Pops", price: "$25+", img: "6df6fbb0ad49d05a088b6a2e04e29c68_3.jpeg" },
    { title: "Custom Cakes", price: "$60+", img: "79d3786ce3ca688aeb227c38e1410e59_0.jpeg" },
    { title: "Specialty Desserts", price: "$50+", img: "82b0cc4e04f88c7decd58b12dd8745e5_2.jpeg" }
  ];

  const styles = {
    page: { fontFamily: "Arial", background: "#fff0f5", minHeight: "100vh" },
    header: { display: "flex", justifyContent: "space-between", padding: "20px", background: "white", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" },
    title: { color: "#e91e63" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))", gap: "20px", padding: "20px" },
    card: { background: "white", padding: "15px", borderRadius: "15px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" },
    img: { width: "100%", borderRadius: "10px" },
    button: { background: "#e91e63", color: "white", border: "none", padding: "10px", width: "100%", borderRadius: "10px", cursor: "pointer", marginTop: "10px" },
    cart: { position: "fixed", top: "20px", right: "20px", background: "#e91e63", color: "white", padding: "10px 15px", borderRadius: "20px", cursor: "pointer" }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Shop Sweetie Kakes</h1>
        <div style={styles.cart} onClick={() => alert("Cart coming soon!")}>Cart</div>
      </header>

      <div style={styles.grid}>
        {products.map((item, index) => (
          <div key={index} style={styles.card}>
            <img src={item.img} alt={item.title} style={styles.img} />
            <h3>{item.title}</h3>
            <p>{item.price}</p>
            <button style={styles.button}>Add to Cart</button>
          </div>
        ))}
      </div>

      <footer style={{ textAlign: "center", padding: "20px" }}>
        © 2026 Shop Sweetie Kakes | shopsweetiekakes.com
      </footer>
    </div>
  );
}
