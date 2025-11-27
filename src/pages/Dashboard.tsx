import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '@/context/StudentContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { logEvent } from '@/lib/api';
import { LogOut, BookOpen, Video, FileText, ChevronRight } from 'lucide-react';
import { Chapter, Section } from '@/types/student';

const Dashboard = () => {
  const { profile, data, selection, updateSelection, logout } = useStudent();
  const navigate = useNavigate();
  const [filteredChapters, setFilteredChapters] = useState<Chapter[]>([]);

  useEffect(() => {
    if (!profile || !data) {
      navigate('/');
      return;
    }
  }, [profile, data, navigate]);

  useEffect(() => {
    if (!data || !selection.module || !selection.class || !selection.subject) {
      setFilteredChapters([]);
      return;
    }

    const module = data.modules.find((m) => m.id === selection.module);
    if (!module) return;

    const classItem = module.classes.find((c) => c.id === selection.class);
    if (!classItem) return;

    const subject = classItem.subjects.find((s) => s.id === selection.subject);
    if (!subject) return;

    setFilteredChapters(subject.chapters);
  }, [data, selection.module, selection.class, selection.subject]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleChapterClick = async (chapterId: string) => {
    updateSelection({ chapter: chapterId, section: '' });
    
    if (profile) {
      await logEvent({
        studentId: profile.id,
        event: 'OPEN_CHAPTER',
        module: selection.module,
        class: selection.class,
        subject: selection.subject,
        chapter: chapterId,
        section: '',
      });
    }
  };

  const handleSectionClick = async (section: Section) => {
    updateSelection({ section: section.id });
    
    if (profile) {
      await logEvent({
        studentId: profile.id,
        event: 'OPEN_SECTION',
        module: selection.module,
        class: selection.class,
        subject: selection.subject,
        chapter: selection.chapter,
        section: section.id,
      });
    }
    
    navigate('/viewer');
  };

  const selectedChapter = filteredChapters.find((ch) => ch.id === selection.chapter);

  if (!profile || !data) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">
                  Welcome, {profile.name || profile.id}
                </h1>
                <p className="text-xs text-muted-foreground">
                  ID: {profile.id} | Roll: {profile.rollNo}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Filters */}
        <Card className="shadow-lg border-2">
          <CardHeader>
            <CardTitle>Select Your Course</CardTitle>
            <CardDescription>Choose module, class, and subject to view chapters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Module</label>
                <Select
                  value={selection.module}
                  onValueChange={(value) =>
                    updateSelection({ module: value, class: '', subject: '', chapter: '', section: '' })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select module" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {data.modules.map((module) => (
                      <SelectItem key={module.id} value={module.id}>
                        {module.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Class</label>
                <Select
                  value={selection.class}
                  onValueChange={(value) =>
                    updateSelection({ class: value, subject: '', chapter: '', section: '' })
                  }
                  disabled={!selection.module}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {data.modules
                      .find((m) => m.id === selection.module)
                      ?.classes.map((classItem) => (
                        <SelectItem key={classItem.id} value={classItem.id}>
                          {classItem.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Select
                  value={selection.subject}
                  onValueChange={(value) => updateSelection({ subject: value, chapter: '', section: '' })}
                  disabled={!selection.class}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {data.modules
                      .find((m) => m.id === selection.module)
                      ?.classes.find((c) => c.id === selection.class)
                      ?.subjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.id}>
                          {subject.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chapters */}
        {filteredChapters.length > 0 && (
          <Card className="shadow-lg border-2">
            <CardHeader>
              <CardTitle>Chapters</CardTitle>
              <CardDescription>Select a chapter to view its sections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {filteredChapters.map((chapter) => (
                  <Button
                    key={chapter.id}
                    variant={selection.chapter === chapter.id ? 'default' : 'outline'}
                    className="justify-between h-auto py-3 px-4 text-left"
                    onClick={() => handleChapterClick(chapter.id)}
                  >
                    <span className="font-medium">{chapter.name}</span>
                    <Badge variant="secondary" className="ml-2">
                      {chapter.sections.length}
                    </Badge>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sections */}
        {selectedChapter && selectedChapter.sections.length > 0 && (
          <Card className="shadow-lg border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>Sections</span>
                <ChevronRight className="w-5 h-5 text-primary" />
                <span className="text-primary">{selectedChapter.name}</span>
              </CardTitle>
              <CardDescription>Click on a section to start learning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {selectedChapter.sections.map((section) => (
                  <Button
                    key={section.id}
                    variant="outline"
                    className="justify-start h-auto py-4 px-4 hover:bg-primary/10 hover:border-primary transition-all"
                    onClick={() => handleSectionClick(section)}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className={`p-2 rounded-lg ${section.type === 'youtube' ? 'bg-red-100' : 'bg-blue-100'}`}>
                        {section.type === 'youtube' ? (
                          <Video className="w-5 h-5 text-red-600" />
                        ) : (
                          <FileText className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-medium">{section.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {section.type === 'youtube' ? 'Video Lesson' : 'PDF Document'}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {filteredChapters.length === 0 && selection.subject && (
          <Card className="shadow-lg">
            <CardContent className="py-12 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No chapters available for this subject</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
