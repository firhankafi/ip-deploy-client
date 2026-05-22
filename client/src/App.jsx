import { Navigate, Route, Routes } from "react-router-dom"

import BaseLayout from "./views/BaseLayout"

import HomePage from "./views/HomePage"
import LoginPage from "./views/LoginPage"
import RegisterPage from "./views/RegisterPage"
import DetailPage from "./views/DetailPage"
import RecommendationPage from "./views/RecommendationPage"
import WatchlistPage from "./views/WatchlistPage"
import HistoryPage from "./views/HistoryPage"

function App() {

  return (

    <Routes>

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/register"
        element={<RegisterPage />}
      />

      <Route element={<BaseLayout />}>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/anime/:id"
          element={<DetailPage />}
        />

        <Route
          path="/recommendation"
          element={<RecommendationPage />}
        />

        <Route
          path="/watchlist"
          element={<WatchlistPage />}
        />

        <Route
          path="/history"
          element={<HistoryPage />}
        />

      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>

  )

}

export default App