import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { UserPlus, ArrowLeft, Copy, Check } from "lucide-react";
import { createUser } from "@/lib/users";

const CreateAccount = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  const [credentials, setCredentials] = useState<{ userId: string; password: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCreateAccount = async () => {
    setLoading(true);

    // Simulate small delay for UX
    setTimeout(() => {
      const { userId, password } = createUser();
      
      setCredentials({ userId, password });
      setAccountCreated(true);
      setLoading(false);
      toast.success("Account created successfully!");
    }, 800);
  };

  const copyCredentials = () => {
    if (credentials) {
      navigator.clipboard.writeText(`User ID: ${credentials.userId}\nPassword: ${credentials.password}`);
      setCopied(true);
      toast.success("Credentials copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center pt-16 pb-12 px-4">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          {!accountCreated ? (
            <Card variant="neon-pink" className="animate-slide-up">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  <span className="text-secondary">Create</span> Account
                </CardTitle>
                <CardDescription>
                  Get your unique User ID and start earning points today!
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="bg-muted/50 rounded-lg p-6 mb-6">
                  <p className="text-muted-foreground text-sm mb-4">
                    Click the button below to generate your account credentials. 
                    You'll receive a unique User ID and temporary password.
                  </p>
                  <ul className="text-left text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Sequential User ID (e.g., 01, 02, 03...)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Temporary password (change it anytime)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      Start earning points immediately
                    </li>
                  </ul>
                </div>

                <Button 
                  onClick={handleCreateAccount}
                  variant="neon-solid-pink" 
                  className="w-full" 
                  size="lg"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-secondary-foreground mr-2" />
                      Creating Account...
                    </span>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Create My Account
                    </>
                  )}
                </Button>

                <p className="mt-6 text-muted-foreground text-sm">
                  Already have an account?{" "}
                  <Link to="/customer-login" className="text-primary hover:underline">
                    Sign in here
                  </Link>
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card variant="neon" className="animate-slide-up">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">
                  Account <span className="text-primary">Created!</span>
                </CardTitle>
                <CardDescription>
                  Save your credentials - you'll need them to log in
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-6 mb-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">User ID</p>
                      <p className="font-display text-3xl font-bold text-primary">
                        {credentials?.userId}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Temporary Password</p>
                      <p className="font-mono text-xl font-bold">
                        {credentials?.password}
                      </p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={copyCredentials}
                  variant="outline" 
                  className="w-full mb-4"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Credentials
                    </>
                  )}
                </Button>

                <Button 
                  onClick={() => navigate("/customer-login")}
                  variant="neon-solid" 
                  className="w-full" 
                  size="lg"
                >
                  Go to Login
                </Button>

                <p className="mt-4 text-xs text-muted-foreground text-center">
                  You can change your password anytime from your dashboard.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CreateAccount;
