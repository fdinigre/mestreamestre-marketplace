import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import SellerDashboard from "./pages/SellerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import AccountSetup from "./pages/AccountSetup";
import UploadProduct from "./pages/UploadProduct";
import CreateBundle from "./pages/CreateBundle";
import Storefront from "./pages/Storefront";
import Cart from "./pages/Cart";
import Notifications from "./pages/Notifications";
import Favorites from "./pages/Favorites";
import AdminDashboard from "./pages/AdminDashboard";
import Search from "./pages/Search";
import SellerReviews from "./pages/SellerReviews";
import SellerAnalytics from "./pages/SellerAnalytics";
import SellerSettings from "./pages/SellerSettings";
import FAQ from "./pages/FAQ";
import About from "./pages/About";
import UserProfile from "./pages/UserProfile";
import BecomeASeller from "./pages/BecomeASeller";
import SellerProfile from "./pages/SellerProfile";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/buscar" component={Search} />
      <Route path="/faq" component={FAQ} />
      <Route path="/sobre" component={About} />
      <Route path="/vender" component={BecomeASeller} />
      <Route path="/produto/:id" component={ProductDetail} />
      <Route path="/loja/:slug" component={SellerProfile} />      <Route path={"/carrinho"} component={Cart} />
      <Route path={"/notificacoes"} component={Notifications} />
      <Route path={"/favoritos"} component={Favorites} />
      <Route path="/perfil" component={UserProfile} />
      <Route path="/admin" component={AdminDashboard} />      <Route path="/vendedor/dashboard" component={SellerDashboard} />
      <Route path="/vendedor/upload" component={UploadProduct} />
      <Route path="/vendedor/criar-bundle" component={CreateBundle} />
      <Route path="/vendedor/avaliacoes" component={SellerReviews} />
      <Route path="/vendedor/analytics" component={SellerAnalytics} />
      <Route path="/vendedor/configuracoes" component={SellerSettings} />
      <Route path="/comprador/dashboard" component={BuyerDashboard} />
      <Route path="/configurar-conta" component={AccountSetup} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
