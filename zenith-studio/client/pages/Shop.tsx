import { RawImg, NavBar } from "@/components";

export default function Shop() {
  const products = [
    {
      name: "Kozmo",
      description: "Ground coffee, medium roast", 
      price: "$19.99",
      image: "https://framerusercontent.com/images/NXttOnsmf4ONyIuiMGkBzv7ECU.jpg?scale-down-to=1024",
      href: "/shop/kozmo"
    },
    {
      name: "Lunar",
      description: "Ground coffee, light roast",
      price: "$24.99", 
      image: "https://framerusercontent.com/images/nuTc250d2Y6Wnx4FdH82PqKsYA.jpg?scale-down-to=1024",
      href: "/shop/lunar"
    },
    {
      name: "The One®",
      description: "Ground coffee, medium roast",
      price: "$14.99",
      image: "https://framerusercontent.com/images/2mnN6p3fJB8lHlsdZ1TEjQv2ayU.jpg?scale-down-to=1024", 
      href: "/shop/the-one"
    },
    {
      name: "Arkan",
      description: "Ground coffee, light roast",
      price: "$19.99",
      image: "https://framerusercontent.com/images/5c3PIy4m4YvRO0MIbc1NeBfMaXU.jpg?scale-down-to=1024",
      href: "/shop/arkan"
    },
    {
      name: "Nairo", 
      description: "Ground coffee, medium roast",
      price: "$19.99",
      image: "https://framerusercontent.com/images/5SrlAPZTOT6JPRKJyGo6o4Zfxog.jpg?scale-down-to=1024",
      href: "/shop/nairo"
    },
    {
      name: "Krishna",
      description: "Ground coffee, medium roast", 
      price: "$19.99",
      image: "https://framerusercontent.com/images/gsSLneJqKhA2p3ZtJxf4rM1a4.jpg",
      href: "/shop/krishna"
    },
    {
      name: "Kozmo Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://framerusercontent.com/images/NXttOnsmf4ONyIuiMGkBzv7ECU.jpg?scale-down-to=1024",
      href: "/shop/kozmo-plus"
    },
    {
      name: "Lunar Plus", 
      description: "Ground coffee, double light roast",
      price: "$34.99",
      image: "https://framerusercontent.com/images/nuTc250d2Y6Wnx4FdH82PqKsYA.jpg?scale-down-to=1024",
      href: "/shop/lunar-plus"
    },
    {
      name: "The One® Plus",
      description: "Ground coffee, double medium roast", 
      price: "$49.99",
      image: "https://framerusercontent.com/images/2mnN6p3fJB8lHlsdZ1TEjQv2ayU.jpg?scale-down-to=1024",
      href: "/shop/the-one-plus"
    },
    {
      name: "Arkan Plus",
      description: "Ground coffee, double light roast",
      price: "$34.99", 
      image: "https://framerusercontent.com/images/5c3PIy4m4YvRO0MIbc1NeBfMaXU.jpg?scale-down-to=1024",
      href: "/shop/arkan-plus"
    },
    {
      name: "Nairo Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://framerusercontent.com/images/5SrlAPZTOT6JPRKJyGo6o4Zfxog.jpg?scale-down-to=1024", 
      href: "/shop/nairo-plus"
    },
    {
      name: "Krishna Plus",
      description: "Ground coffee, double medium roast",
      price: "$34.99",
      image: "https://framerusercontent.com/images/gsSLneJqKhA2p3ZtJxf4rM1a4.jpg",
      href: "/shop/krishna-plus"
    }
  ];

  return (
    <div style={{ 
      pointerEvents: "auto",
      color: "rgb(2, 8, 23)",
      backgroundColor: "rgb(255, 255, 255)",
      font: '400 16px/24px ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    }}>
      <NavBar />
      
      <div style={{
        marginTop: "80px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "100%"
      }}>
        {/* Header Section */}
        <header style={{
          alignContent: "center", 
          alignItems: "center",
          backgroundColor: "rgb(115, 34, 255)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column", 
          gap: "8px",
          justifyContent: "flex-start",
          overflow: "hidden",
          padding: "40px 24px 112px",
          position: "relative",
          width: "100%"
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: "center",
            width: "100%"
          }}>
            <h1 style={{
              color: "rgb(255, 255, 255)",
              fontFamily: "Archivo, sans-serif",
              fontSize: "clamp(80px, 15vw, 175px)",
              fontWeight: "900",
              letterSpacing: "-7px",
              lineHeight: "1.1",
              textAlign: "center"
            }}>
              SHOP
            </h1>
          </div>
          <div style={{
            textAlign: "center",
            width: "100%"
          }}>
            <h5 style={{
              color: "rgb(255, 255, 255)",
              fontFamily: 'Inter, "Inter Placeholder", sans-serif',
              fontSize: "clamp(24px, 4vw, 34px)",
              fontWeight: "700",
              letterSpacing: "-1.02px",
              lineHeight: "1.2",
              textAlign: "center"
            }}>
              Goodness to your doorstep.
            </h5>
          </div>
        </header>

        {/* Products Grid */}
        <section style={{
          backgroundColor: "rgb(234, 237, 246)",
          borderRadius: "24px",
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          justifyContent: "center", 
          padding: "40px 24px",
          position: "relative",
          width: "100%"
        }}>
          {products.map((product, index) => (
            <div key={index} style={{
              alignSelf: "start",
              position: "relative",
              width: "100%"
            }}>
              <a 
                href={product.href}
                style={{
                  alignContent: "center",
                  alignItems: "center", 
                  backgroundColor: "rgb(255, 255, 255)",
                  borderRadius: "16px",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0px",
                  height: "min-content",
                  justifyContent: "flex-start",
                  overflow: "hidden",
                  position: "relative",
                  textDecoration: "none",
                  width: "100%",
                  transition: "transform 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <div style={{
                  height: "400px",
                  overflow: "hidden", 
                  position: "relative",
                  width: "100%"
                }}>
                  <RawImg
                    decoding="async"
                    alt={product.name}
                    image={product.image}
                    style={{
                      height: "100%",
                      objectFit: "cover",
                      width: "100%"
                    }}
                  />
                </div>
                <div style={{
                  alignContent: "center",
                  alignItems: "center", 
                  display: "flex",
                  height: "min-content",
                  justifyContent: "space-between",
                  minWidth: "200px",
                  padding: "24px",
                  position: "relative",
                  width: "100%"
                }}>
                  <div style={{
                    alignContent: "center",
                    alignItems: "center",
                    display: "flex",
                    flexBasis: "0px",
                    flexDirection: "column", 
                    flexGrow: "1",
                    gap: "4px",
                    height: "min-content",
                    justifyContent: "flex-start",
                    position: "relative",
                    width: "1px"
                  }}>
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      position: "relative", 
                      width: "100%"
                    }}>
                      <p style={{
                        color: "rgb(29, 26, 64)",
                        fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                        fontSize: "16px",
                        fontWeight: "700",
                        lineHeight: "24px",
                        textAlign: "left"
                      }}>
                        {product.name}
                      </p>
                    </div>
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      position: "relative",
                      width: "100%"
                    }}>
                      <p style={{
                        color: "rgb(112, 117, 140)",
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px", 
                        lineHeight: "24px",
                        textAlign: "left"
                      }}>
                        {product.description}
                      </p>
                    </div>
                  </div>
                  <div style={{
                    alignContent: "center",
                    alignItems: "center",
                    backgroundColor: "rgb(234, 237, 246)",
                    borderRadius: "50px", 
                    display: "flex",
                    gap: "12px",
                    height: "min-content",
                    justifyContent: "center",
                    padding: "8px 16px",
                    position: "relative"
                  }}>
                    <p style={{
                      color: "rgb(29, 26, 64)",
                      fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                      fontSize: "14px",
                      fontWeight: "600",
                      lineHeight: "24px",
                      textAlign: "left"
                    }}>
                      {product.price}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </section>

        {/* Newsletter Section */}
        <section style={{
          alignContent: "center",
          alignItems: "center",
          backgroundColor: "rgb(147, 243, 170)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column", 
          gap: "8px",
          justifyContent: "flex-start",
          overflow: "hidden",
          padding: "96px 24px",
          position: "relative",
          width: "100%"
        }}>
          <div style={{
            alignContent: "center",
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            gap: "25px",
            height: "min-content",
            justifyContent: "flex-start",
            position: "relative",
            maxWidth: "520px"
          }}>
            <div style={{
              alignContent: "center", 
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              height: "min-content",
              justifyContent: "flex-start",
              position: "relative",
              width: "100%"
            }}>
              <h4 style={{
                color: "rgb(29, 26, 64)",
                fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                fontSize: "56px",
                fontWeight: "700",
                letterSpacing: "-2.24px",
                lineHeight: "60px",
                textAlign: "center"
              }}>
                Stay in touch!
              </h4>
              <p style={{
                color: "rgb(29, 26, 64)",
                fontFamily: 'Inter, "Inter Placeholder", sans-serif', 
                fontSize: "16px",
                fontWeight: "600",
                lineHeight: "24px",
                opacity: "0.7",
                textAlign: "center"
              }}>
                Latest offers, news, & goodies to your inbox.
              </p>
            </div>
            <form style={{
              alignContent: "flex-start",
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              height: "min-content",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative",
              width: "100%"
            }}>
              <div style={{
                backgroundColor: "rgb(255, 255, 255)",
                borderRadius: "100px",
                height: "68px",
                overflow: "hidden",
                position: "relative",
                width: "100%"
              }}>
                <input
                  type="email"
                  required
                  name="Email"
                  placeholder="Your email address"
                  style={{
                    border: "none",
                    color: "rgb(29, 26, 64)",
                    cursor: "text",
                    display: "inline-block",
                    fontFamily: "Inter",
                    fontSize: "16px", 
                    height: "100%",
                    lineHeight: "19.2px",
                    outline: "none",
                    padding: "24px",
                    textOverflow: "ellipsis",
                    width: "100%"
                  }}
                />
              </div>
              <div style={{
                height: "52px",
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-26px)",
                zIndex: "1"
              }}>
                <button
                  type="submit"
                  style={{
                    alignContent: "center",
                    alignItems: "center",
                    backgroundColor: "rgb(115, 34, 255)",
                    border: "none",
                    borderRadius: "50px",
                    cursor: "pointer",
                    display: "flex",
                    gap: "0px",
                    height: "100%",
                    justifyContent: "center",
                    padding: "14px 20px",
                    position: "relative",
                    width: "min-content"
                  }}
                >
                  <p style={{
                    color: "rgb(255, 255, 255)",
                    fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                    fontSize: "16px",
                    fontWeight: "700",
                    lineHeight: "24px",
                    textAlign: "left"
                  }}>
                    Subscribe
                  </p>
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          alignContent: "center",
          alignItems: "center",
          backgroundColor: "rgb(115, 34, 255)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          justifyContent: "center",
          overflow: "hidden",
          padding: "80px 24px",
          position: "relative",
          width: "100%"
        }}>
          <div style={{
            alignContent: "center",
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            gap: "60px",
            height: "min-content",
            justifyContent: "flex-start",
            position: "relative"
          }}>
            <div style={{
              alignContent: "center",
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              height: "min-content",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative"
            }}>
              <div style={{
                aspectRatio: "2.20994 / 1",
                position: "relative",
                width: "400px"
              }}>
                <RawImg
                  decoding="async"
                  width="380"
                  height="139"
                  alt=""
                  image="https://framerusercontent.com/images/XGurtpP64iIvOXNApTLw9to.svg"
                  style={{
                    aspectRatio: "auto 380 / 139",
                    height: "100%",
                    objectFit: "contain",
                    width: "100%"
                  }}
                />
              </div>
            </div>
            <div style={{
              alignContent: "center", 
              alignItems: "center",
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              height: "min-content",
              justifyContent: "center",
              position: "relative"
            }}>
              {[
                { text: "Home", href: "/" },
                { text: "Menu", href: "/menu" },
                { text: "Shop", href: "/shop" },
                { text: "Locations", href: "/locations" },
                { text: "Contact", href: "/contact" }
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  style={{
                    color: "rgb(255, 255, 255)",
                    cursor: "pointer",
                    fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "24px",
                    textAlign: "left",
                    textDecoration: "none"
                  }}
                >
                  {item.text}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
