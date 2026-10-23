import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '@/context/StudentContext';
import { Button } from '@/components/ui/button';
import { logEvent } from '@/lib/api';
import { ArrowLeft, CheckCircle2, ExternalLink, Loader2 } from 'lucide-react';
import { Section } from '@/types/student';
import { toast } from 'sonner';

const Viewer = () => {
  const { profile, data, selection, updateSelection } = useStudent();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile || !data) {
      navigate('/');
      return;
    }

    if (!selection.section) {
      navigate('/dashboard');
      return;
    }

    // Find the selected chapter (FLAT model)
const chapter = data.chapters.find(
  (ch) =>
    ch.module === selection.module &&
    ch.class === selection.class &&
    ch.subject === selection.subject &&
    ch.chapter === selection.chapter
);

// Find the selected section by NAME
const foundSection = chapter?.sections.find(
  (s) => s.name === selection.section
);

    if (!foundSection) {
      toast.error('Section not found');
      navigate('/dashboard');
      return;
    }

    setSection(foundSection);
    setLoading(false);
  }, [profile, data, selection, navigate]);

  const handleMarkDone = async () => {
    if (profile) {
      await logEvent({
        studentId: profile.id,
        event: 'FINISH_SECTION',
        module: selection.module,
        class: selection.class,
        subject: selection.subject,
        chapter: selection.chapter,
        section: selection.section,
      });
    }

    toast.success('Section marked as complete!');
    navigate('/dashboard');
  };

  const handleBack = () => {
    updateSelection({ section: '' });
    navigate('/dashboard');
  };

  const getYouTubeEmbedUrl = (url: string): string => {
    // Extract video ID from various YouTube URL formats
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  // viewerng is the current-generation Drive viewer (also used by Gmail on
  // mobile). Unlike the legacy docs.google.com/gview embed, it renders fine
  // on phones: iframe navigations are allowed and Google's servers fetch the
  // file, so no third-party cookies or CORS are needed.
  const getPdfViewerUrl = (url: string): string => {
    const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
    const idMatch = url.match(/drive\.google\.com\/.*[?&]id=([\w-]+)/);
    const driveId = fileMatch?.[1] ?? idMatch?.[1];
    const pdfUrl = driveId
      ? `https://drive.google.com/uc?id=${driveId}&export=download`
      : url;
    return `https://drive.google.com/viewerng/viewer?embedded=true&url=${encodeURIComponent(pdfUrl)}`;
  };

  const extractSlideId = (url: string): string => {
    try {
      const match = url.match(/presentation\/d\/([^\/]+)/);
      return match ? match[1] : '';
    } catch {
      return '';
    }
  };

  const getSlidesEmbedUrl = (url: string): string => {
    const slideId = extractSlideId(url);
    return `https://docs.google.com/presentation/d/${slideId}/embed?start=false&loop=false&delayms=3000`;
  };

  if (loading || !section) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="text-slate-200 hover:text-white hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <h1 className="text-sm md:text-base font-semibold text-white truncate flex-1 text-center">
              {section.name}
            </h1>

            {section.type === 'pdf' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(section.url, '_blank', 'noopener,noreferrer')}
                className="text-slate-200 hover:text-white hover:bg-slate-800"
              >
                <ExternalLink className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Open</span>
              </Button>
            )}

            <Button
              variant="default"
              size="sm"
              onClick={handleMarkDone}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Mark Done</span>
              <span className="sm:hidden">Done</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 container mx-auto p-4">
        <div className="w-full h-full bg-slate-900 rounded-lg overflow-hidden shadow-2xl border border-slate-800">
          {section.type === 'youtube' ? (
            <iframe
              src={getYouTubeEmbedUrl(section.url)}
              title={section.name}
              className="w-full h-full min-h-[400px] md:min-h-[600px]"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : section.type === 'slides' ? (
            <iframe
              src={getSlidesEmbedUrl(section.url)}
              title={section.name}
              className="w-full h-full min-h-[400px] md:min-h-[600px]"
            />
          ) : section.type === 'pdf' ? (
            <iframe
              src={getPdfViewerUrl(section.url)}
              title={section.name}
              className="w-full h-full min-h-[400px] md:min-h-[600px]"
            />
          ) : (
            <div className="w-full h-full min-h-[400px] md:min-h-[600px] flex items-center justify-center text-slate-400">
              Unsupported content type: {section.type}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Viewer;
