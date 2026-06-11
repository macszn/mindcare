
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, PlusCircle, Edit, Trash2, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

type MoodEntry = {
  id: number;
  date: Date;
  mood: string;
  content: string;
  tags: string[];
};

const moods = [
  { value: 'happy', label: 'Happy 😊', color: 'bg-green-100 text-green-800 border-green-200' },
  { value: 'calm', label: 'Calm 😌', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { value: 'anxious', label: 'Anxious 😰', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { value: 'sad', label: 'Sad 😢', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { value: 'angry', label: 'Angry 😠', color: 'bg-red-100 text-red-800 border-red-200' },
  { value: 'tired', label: 'Tired 😴', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  { value: 'excited', label: 'Excited 🤩', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'grateful', label: 'Grateful 🙏', color: 'bg-teal-100 text-teal-800 border-teal-200' },
];

const JournalPage = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [mood, setMood] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [entries, setEntries] = useState<MoodEntry[]>([
    {
      id: 1,
      date: new Date(Date.now() - 86400000), // Yesterday
      mood: 'happy',
      content: 'Had a great day at work. Everything seemed to go right!',
      tags: ['work', 'success', 'productive']
    },
    {
      id: 2,
      date: new Date(Date.now() - 86400000 * 2), // 2 days ago
      mood: 'anxious',
      content: 'Feeling nervous about the upcoming presentation. Need to prepare more.',
      tags: ['work', 'stress', 'presentation']
    }
  ]);
  const [isEditing, setIsEditing] = useState<number | null>(null);

  const handleAddEntry = () => {
    if (!date || !mood || !content) {
      toast.error('Please fill in all fields');
      return;
    }

    const newEntry: MoodEntry = {
      id: Date.now(),
      date: date,
      mood,
      content,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
    };

    setEntries([newEntry, ...entries]);
    toast.success('Journal entry added!');
    
    // Clear form
    setDate(new Date());
    setMood('');
    setContent('');
    setTags('');
  };

  const handleEditEntry = (id: number) => {
    const entry = entries.find(e => e.id === id);
    if (entry) {
      setIsEditing(id);
      setDate(entry.date);
      setMood(entry.mood);
      setContent(entry.content);
      setTags(entry.tags.join(', '));
    }
  };

  const handleUpdateEntry = () => {
    if (!isEditing) return;
    
    const updatedEntries = entries.map(entry => {
      if (entry.id === isEditing) {
        return {
          ...entry,
          date: date || new Date(),
          mood,
          content,
          tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
        };
      }
      return entry;
    });
    
    setEntries(updatedEntries);
    toast.success('Journal entry updated!');
    
    // Clear form and exit edit mode
    setIsEditing(null);
    setDate(new Date());
    setMood('');
    setContent('');
    setTags('');
  };

  const handleDeleteEntry = (id: number) => {
    setEntries(entries.filter(entry => entry.id !== id));
    toast.success('Journal entry deleted');
  };

  const getMoodLabel = (moodValue: string) => {
    const foundMood = moods.find(m => m.value === moodValue);
    return foundMood ? foundMood.label : moodValue;
  };
  
  const getMoodColor = (moodValue: string) => {
    const foundMood = moods.find(m => m.value === moodValue);
    return foundMood ? foundMood.color : 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Mood Journal</h1>
        <p className="text-muted-foreground">Track your emotions and reflect on your mental wellbeing</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Journal Entry Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>{isEditing ? 'Edit Entry' : 'New Entry'}</CardTitle>
            <CardDescription>
              How are you feeling today? Share your thoughts and emotions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Mood</label>
              <Select value={mood} onValueChange={setMood}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your mood" />
                </SelectTrigger>
                <SelectContent>
                  {moods.map((mood) => (
                    <SelectItem key={mood.value} value={mood.value}>
                      {mood.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Journal Entry</label>
              <Textarea
                placeholder="Write about how you're feeling..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Tags</label>
              <Input
                placeholder="work, family, self-care (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            {isEditing ? (
              <div className="flex space-x-2 w-full">
                <Button variant="outline" className="flex-1" onClick={() => setIsEditing(null)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleUpdateEntry}>
                  <Save className="mr-2 h-4 w-4" /> Update
                </Button>
              </div>
            ) : (
              <Button className="w-full" onClick={handleAddEntry}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Entry
              </Button>
            )}
          </CardFooter>
        </Card>
        
        {/* Journal Entries List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold mb-4">Your Journal Entries</h2>
          
          {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-60 bg-secondary/30 rounded-lg border border-border">
              <div className="text-4xl mb-2">📓</div>
              <h3 className="font-medium text-lg">No entries yet</h3>
              <p className="text-muted-foreground text-center max-w-xs mt-1">
                Start tracking your moods by adding your first journal entry.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <Card key={entry.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {format(entry.date, 'EEEE, MMMM d, yyyy')}
                      </CardTitle>
                      <CardDescription>{format(entry.date, 'h:mm a')}</CardDescription>
                    </div>
                    <div className={cn("px-3 py-1 rounded-full text-xs font-medium", getMoodColor(entry.mood))}>
                      {getMoodLabel(entry.mood)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{entry.content}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {entry.tags.map((tag, i) => (
                      <span key={i} className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end space-x-2 pt-0">
                  <Button variant="ghost" size="sm" onClick={() => handleEditEntry(entry.id)}>
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteEntry(entry.id)}>
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalPage;
