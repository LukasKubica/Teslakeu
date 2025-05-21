import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";
import { Shield, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const [_, navigate] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    // For demo purposes, hardcoded admin credentials
    // In a real app, this would be validated securely on the server
    if (username === "admin" && password === "teslak123") {
      toast({
        title: t("Prihlásenie úspešné", "Login Successful"),
        description: t("Vitajte v administrátorskom rozhraní", "Welcome to the admin dashboard"),
      });
      
      // Store auth state in sessionStorage
      sessionStorage.setItem("adminAuth", "true");
      
      // Navigate to admin dashboard
      navigate("/admin/dashboard");
    } else {
      setError(t(
        "Nesprávne používateľské meno alebo heslo", 
        "Incorrect username or password"
      ));
      toast({
        title: t("Chyba prihlásenia", "Login Error"),
        description: t(
          "Nesprávne používateľské meno alebo heslo", 
          "Incorrect username or password"
        ),
        variant: "destructive",
      });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-black rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">{t("Admin Prihlásenie", "Admin Login")}</h2>
          <p className="mt-2 text-gray-600">
            {t(
              "Prihláste sa pre prístup k administrátorskému rozhraniu", 
              "Sign in to access the admin dashboard"
            )}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                {t("Používateľské meno", "Username")}
              </label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="rounded-sm"
                placeholder="admin"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                {t("Heslo", "Password")}
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-sm"
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-black hover:bg-gray-800"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
                {t("Prihlasujem...", "Signing in...")}
              </span>
            ) : (
              t("Prihlásiť sa", "Sign in")
            )}
          </Button>
          
          <div className="text-center text-xs text-gray-500 mt-4">
            <p>
              {t(
                "Pre demo použite: admin / teslak123", 
                "For demo use: admin / teslak123"
              )}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}