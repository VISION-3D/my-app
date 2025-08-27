import React from "react";
import { Navbar, Nav, Container, Card, Row, Col, Button } from "react-bootstrap";
// ✅ Importation des images locales dans src/assets/
import img1 from "./assets/fonctionnalite.jpeg";
import img2 from "./assets/apprentissage.jpeg";
import img3 from "./assets/projet.jpeg";
import logo from "./assets/logo.png";

function App() {
  const cartes = [
    {
      titre: "Découverte",
      texte: "Explorez de nouvelles fonctionnalités avec React et React-Bootstrap.",
      image: img1, // ✅ image locale
    },
    {
      titre: "Apprentissage",
      texte: "Apprenez à créer des composants réutilisables et modernes.",
      image: img2, // ✅ image locale
    },
    {
      titre: "Projet",
      texte: "Créez des projets React interactifs et attractifs.",
      image: img3, // ✅ image locale
    },
  ];

  return (
    <>
      <div className="App">
        {/* Navbar centrée */}
        <Navbar bg="primary" variant="dark" expand="lg">
          <Container className="justify-content-center">
            <Navbar bg="primary" variant="dark" expand="lg">
  <Container>
    <Navbar.Brand href="#">
      <img
        src={logo}       // ton logo importé
        alt="Logo"
        width="100"       // largeur (tu peux changer)
        height="100"      // hauteur (tu peux changer)
        className="d-inline-block align-top me-2"
      />
     
    </Navbar.Brand>
  </Container>
</Navbar>
            <Nav className="ms-4">
              <Nav.Link href="#">Accueil</Nav.Link>
              <Nav.Link href="#">À propos</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Titre principal */}
        <Container className="text-center my-5">
          <h1 style={{ color: "#0d6efd" }}>Bienvenue sur mon projet React</h1>
          <p style={{ fontSize: "18px" }}>
            Découvrons ensemble comment créer une barre de navigation et des cartes avec React-Bootstrap.
          </p>
        </Container>

        {/* Cartes centrées */}
        <Container className="mb-5">
          <Row className="justify-content-center g-4">
            {cartes.map((carte, index) => (
              <Col key={index} md={4} className="d-flex justify-content-center">
                <Card style={{ width: "18rem" }} className="text-center shadow">
                  {/* ✅ Image locale affichée en haut */}
                  <Card.Img variant="top" src={carte.image} />
                  <Card.Body>
                    <Card.Title>{carte.titre}</Card.Title>
                    <Card.Text>{carte.texte}</Card.Text>
                    <Button variant="primary">En savoir plus</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>

        {/* Footer */}
        <footer className="bg-dark text-white text-center py-3">
          © 2025 Mon Projet React. Tous droits réservés.
        </footer>
      </div>
    </>
  );
}

export default App;
