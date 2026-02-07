import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { LoginScreen } from "./components/mobile/LoginScreen";
import { SignUpScreen } from "./components/mobile/SignUpScreen";
import { MobileAppLayout } from "./components/mobile/MobileAppLayout";
import { HomeScreen } from "./components/mobile/HomeScreen";
import { SensorsDashboard } from "./components/mobile/SensorsDashboard";
import { LightSensorScreen } from "./components/mobile/LightSensorScreen";
import { NutrientsDetailScreen } from "./components/mobile/NutrientsDetailScreen";
import { PHDetailScreen } from "./components/mobile/PHDetailScreen";
import { CheckUpScreen } from "./components/mobile/CheckUpScreen";
import { ImageScanScreen } from "./components/mobile/ImageScanScreen";
import { HistoryScreen } from "./components/mobile/HistoryScreen";
import { HistoryDetailScreen } from "./components/mobile/HistoryDetailScreen";
import { SettingsScreen } from "./components/mobile/SettingsScreen";

type AuthScreen = "login" | "signup";
type AppScreen = "home" | "sensors" | "sensor-detail" | "checkup" | "scan" | "history" | "history-detail" | "settings";

export default function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authScreen, setAuthScreen] = useState<AuthScreen>("login");

  // App navigation state
  const [activeTab, setActiveTab] = useState<AppScreen>("home");
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null);
  const [historyDetail, setHistoryDetail] = useState<{ sensor: string; period: string } | null>(null);

  // Auth handlers
  const handleLogin = () => {
    setIsAuthenticated(true);
    setActiveTab("home");
  };

  const handleSignUp = () => {
    setIsAuthenticated(true);
    setActiveTab("home");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthScreen("login");
    setActiveTab("home");
    setSelectedSensor(null);
    setHistoryDetail(null);
  };

  // Navigation handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab as AppScreen);
    if (tab !== "sensors") {
      setSelectedSensor(null);
    }
    if (tab !== "history") {
      setHistoryDetail(null);
    }
  };

  const handleSensorSelect = (sensorId: string) => {
    setSelectedSensor(sensorId);
    setActiveTab("sensor-detail");
  };

  const handleBackToSensors = () => {
    setSelectedSensor(null);
    setActiveTab("sensors");
  };

  const handleViewHistoryDetail = (sensor: string, period: string) => {
    setHistoryDetail({ sensor, period });
    setActiveTab("history-detail");
  };

  const handleBackToHistory = () => {
    setHistoryDetail(null);
    setActiveTab("history");
  };

  // Header title logic
  const getHeaderTitle = () => {
    if (activeTab === "sensor-detail") {
      switch (selectedSensor) {
        case "light":
          return "Light Sensor";
        case "nutrients":
          return "Nutrients Level";
        case "ph":
          return "pH Level";
        case "temperature":
          return "Temperature";
        case "humidity":
          return "Humidity";
        case "water":
          return "Water Level";
        default:
          return "Sensor Details";
      }
    }
    if (activeTab === "history-detail") {
      return "Data History";
    }
    switch (activeTab) {
      case "home":
        return "Home";
      case "sensors":
        return "Sensors";
      case "checkup":
        return "Check-Up";
      case "scan":
        return "Image Scan";
      case "history":
        return "History";
      case "settings":
        return "Settings";
      default:
        return "Home";
    }
  };

  const getActiveTabForNav = () => {
    if (activeTab === "sensor-detail") return "sensors";
    if (activeTab === "history-detail") return "history";
    return activeTab;
  };

  // Screen rendering logic
  const renderScreen = () => {
    if (activeTab === "sensor-detail") {
      switch (selectedSensor) {
        case "light":
          return <LightSensorScreen onBack={handleBackToSensors} />;
        case "nutrients":
          return <NutrientsDetailScreen onBack={handleBackToSensors} />;
        case "ph":
          return <PHDetailScreen onBack={handleBackToSensors} />;
        default:
          return <SensorsDashboard onSensorSelect={handleSensorSelect} />;
      }
    }

    if (activeTab === "history-detail" && historyDetail) {
      return (
        <HistoryDetailScreen
          sensor={historyDetail.sensor}
          period={historyDetail.period}
          onBack={handleBackToHistory}
        />
      );
    }

    switch (activeTab) {
      case "home":
        return <HomeScreen onNavigate={handleTabChange} />;
      case "sensors":
        return <SensorsDashboard onSensorSelect={handleSensorSelect} />;
      case "checkup":
        return <CheckUpScreen />;
      case "scan":
        return <ImageScanScreen />;
      case "history":
        return <HistoryScreen onViewDetail={handleViewHistoryDetail} />;
      case "settings":
        return <SettingsScreen onLogout={handleLogout} />;
      default:
        return <HomeScreen onNavigate={handleTabChange} />;
    }
  };

  // Auth screens
  if (!isAuthenticated) {
    if (authScreen === "login") {
      return (
        <>
          <LoginScreen
            onLogin={handleLogin}
            onNavigateToSignUp={() => setAuthScreen("signup")}
          />
          <Toaster position="top-center" />
        </>
      );
    }
    
    if (authScreen === "signup") {
      return (
        <>
          <SignUpScreen
            onSignUp={handleSignUp}
            onBackToLogin={() => setAuthScreen("login")}
          />
          <Toaster position="top-center" />
        </>
      );
    }
  }

  // Main app
  return (
    <>
      <MobileAppLayout
        activeTab={getActiveTabForNav()}
        onTabChange={handleTabChange}
        headerTitle={getHeaderTitle()}
        showLogo={activeTab === "home"}
      >
        {renderScreen()}
      </MobileAppLayout>
      
      <Toaster position="top-center" />
    </>
  );
}
