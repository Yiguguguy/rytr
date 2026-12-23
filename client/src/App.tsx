import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

const ChapterPage = lazy(() => import("./pages/Chapter"));
const BankPage = lazy(() => import("./pages/Bank"));
const FlashcardsPage = lazy(() => import("./pages/Flashcards"));
const ExamQuestionsPage = lazy(() => import("./pages/ExamQuestions"));
const DataPreprocessingPage = lazy(() => import("./pages/DataPreprocessing"));

function Router() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <WouterRouter base={base}>
      <Suspense fallback={<div className="min-h-screen bg-paper" />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/chapter/:id" component={ChapterPage} />
          <Route path="/bank" component={BankPage} />
          <Route path="/flashcards" component={FlashcardsPage} />
          <Route path="/exam" component={ExamQuestionsPage} />
          <Route path="/data-preprocessing" component={DataPreprocessingPage} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </WouterRouter>
  );
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
export default App;
