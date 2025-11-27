import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStudent } from '@/context/StudentContext';
import { fetchStudentData, logEvent } from '@/lib/api';
import { toast } from 'sonner';
import { Loader2, BookOpen } from 'lucide-react';

const Login = () => {
  const [studentId, setStudentId] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { setProfile, setData } = useStudent();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentId.trim() || !rollNo.trim()) {
      toast.error('Please enter both Student ID and Roll Number');
      return;
    }

    setLoading(true);

    try {
      const response = await fetchStudentData(studentId.trim(), rollNo.trim());

      if (response.error) {
        toast.error(response.error);
        setLoading(false);
        return;
      }

      if (response.data) {
        const profile = {
          id: studentId.trim(),
          rollNo: rollNo.trim(),
          name: name.trim() || undefined,
        };

        setProfile(profile);
        setData(response.data);

        await logEvent({
          studentId: profile.id,
          event: 'LOGIN',
          module: '',
          class: '',
          subject: '',
          chapter: '',
          section: '',
        });

        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error('No data received from server');
      }
    } catch (error) {
      toast.error('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-in fade-in slide-in-from-top duration-700">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Ajus Student App</h1>
          <p className="text-muted-foreground">Access your learning materials</p>
        </div>

        <Card className="shadow-xl border-2 animate-in fade-in slide-in-from-bottom duration-700">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your courses</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID *</Label>
                <Input
                  id="studentId"
                  type="text"
                  placeholder="Enter your student ID"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                  disabled={loading}
                  className="transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rollNo">Roll Number *</Label>
                <Input
                  id="rollNo"
                  type="text"
                  placeholder="Enter your roll number"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  required
                  disabled={loading}
                  className="transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Name (Optional)</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  className="transition-all"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all"
                disabled={loading}
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Start Learning'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Need help? Contact your administrator
        </p>
      </div>
    </div>
  );
};

export default Login;
