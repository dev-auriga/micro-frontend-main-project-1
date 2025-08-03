import React, { Suspense } from "react";

const Header = React.lazy(() => import("header/Header"));
const Footer = React.lazy(() => import("footer/Footer"));
// const Button = React.lazy(() => import("common/Button"));

const App = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <Header />
    <main>
      <h2>Project 1 Main Content</h2>
      {/* <Button /> */}
    </main>
    <Footer />
  </Suspense>
);

export default App;
