import { RawImg } from "./RawImg";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div style={{
      position: "fixed",
      top: "16px",
      left: "16px",
      right: "16px",
      zIndex: 1000,
      backgroundColor: "rgb(255, 255, 255)",
      borderRadius: "20px",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
    }}>
      <nav style={{
        alignContent: "flex-start",
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "12px 16px",
        position: "relative",
        width: "100%"
      }}>
        <div style={{
          alignContent: "center",
          alignItems: "center",
          backgroundColor: "rgb(147, 243, 170)",
          borderRadius: "16px",
          display: "flex",
          justifyContent: "space-between",
          padding: "12px 20px",
          position: "relative",
          width: "100%"
        }}>
          <div style={{
            height: "22px",
            position: "relative",
            width: "52px"
          }}>
            <Link to="/" style={{
              color: "rgb(29, 26, 64)",
              height: "100%",
              position: "relative",
              width: "100%",
              textDecoration: "none"
            }}>
              <RawImg
                decoding="async"
                width="50"
                height="19"
                alt="Logo"
                image="https://framerusercontent.com/images/K2ZYusAMck7jg9gN9jfI2FAslA.svg"
                style={{
                  aspectRatio: "50 / 19",
                  height: "100%",
                  objectFit: "contain",
                  width: "100%"
                }}
              />
            </Link>
          </div>

          <div style={{
            alignContent: "center",
            alignItems: "center",
            display: "flex",
            gap: "16px",
            height: "min-content",
            justifyContent: "flex-end",
            overflowX: "auto",
            whiteSpace: "nowrap"
          }}>
            {[
              { text: "Home", href: "/" },
              { text: "Menu", href: "/menu" },
              { text: "Shop", href: "/shop" },
              { text: "Locations", href: "/locations" },
              { text: "Contact", href: "/contact" }
            ].map((item, index) => (
              <div key={index} style={{
                position: "relative"
              }}>
                <Link
                  to={item.href}
                  style={{
                    color: "rgb(29, 26, 64)",
                    cursor: "pointer",
                    fontFamily: 'Inter, "Inter Placeholder", sans-serif',
                    fontSize: "14px",
                    fontWeight: "600",
                    lineHeight: "20px",
                    textAlign: "left",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    padding: "4px 8px",
                    borderRadius: "8px",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(29, 26, 64, 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {item.text}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
