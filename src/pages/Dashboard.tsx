import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '@/context/StudentContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { LogOut, BookOpen, Video, FileText, Presentation, ChevronRight } from 'lucide-react';
import { Chapter, Section } from '@/types/student';

const Dashboard = () => {
  const { profile, data, selection, updateSelection, logout } = useStudent();
  const navigate = useNavigate();

  useEffect(() => {
    if (!profile || !data) {
      navigate('/');
    }
  }, [profile, data, navigate]);

  const filteredChapters = useMemo(() => {
    if (!data) return [];
    return data.chapters.filter(
      (ch) =>
        ch.module === selection.module &&
        ch.class === selection.class &&
        ch.subject === selection.subject
    );
  }, [data, selection]);

  const selectedChapter = filteredChapters.find(
    (ch) => ch.chapter === selection.chapter
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleChapterClick = (chapterName: string) => {
    updateSelection({ chapter: chapterName, section: '' });
  };

  const handleSectionClick = (section: Section) => {
    updateSelection({ section: section.name });
    navigate('/viewer');
  };

  if (!profile || !data) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold">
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
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Filters */}
        <Card className="shadow-lg border-2">
          <CardHeader>
            <CardTitle>Select Your Course</CardTitle>
            <CardDescription>
              Choose module, class, and subject to view chapters
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {/* Module */}
            <div>
              <label className="text-sm font-medium">Module</label>
              <Select
                value={selection.module}
                onValueChange={(v) =>
                  updateSelection({ module: v, class: '', subject: '', chapter: '', section: '' })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select module" />
                </SelectTrigger>
                <SelectContent>
                  {data.modules.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Class */}
            <div>
              <label className="text-sm font-medium">Class</label>
              <Select
                value={selection.class}
                disabled={!selection.module}
                onValueChange={(v) =>
                  updateSelection({ class: v, subject: '', chapter: '', section: '' })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  {data.classes.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Subject */}
            <div>
              <label className="text-sm font-medium">Subject</label>
              <Select
                value={selection.subject}
                disabled={!selection.class}
                onValueChange={(v) =>
                  updateSelection({ subject: v, chapter: '', section: '' })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {data.subjects.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Chapters */}
        {filteredChapters.length > 0 && (
          <Card className="shadow-lg border-2">
            <CardHeader>
              <CardTitle>Chapters</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {filteredChapters.map((ch) => (
                <Button
                  key={ch.chapter}
                  variant={selection.chapter === ch.chapter ? 'default' : 'outline'}
                  onClick={() => handleChapterClick(ch.chapter)}
                  className="justify-between"
                >
                  {ch.chapter}
                  <Badge variant="secondary">{ch.sections.length}</Badge>
                </Button>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Sections */}
        {selectedChapter && (
          <Card className="shadow-lg border-2 border-primary/20">
            <CardHeader>
              <CardTitle>{selectedChapter.chapter}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {selectedChapter.sections.map((sec) => (
                <Button
                  key={sec.name}
                  variant="outline"
                  onClick={() => handleSectionClick(sec)}
                  className="justify-start"
                >
                  {sec.type === 'youtube' ? (
                    <Video className="w-4 h-4 mr-2 text-red-600" />
                  ) : sec.type === 'slides' ? (
                    <Presentation className="w-4 h-4 mr-2 text-amber-600" />
                  ) : (
                    <FileText className="w-4 h-4 mr-2 text-blue-600" />
                  )}
                  {sec.name}
                </Button>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
