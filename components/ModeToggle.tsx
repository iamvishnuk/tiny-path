import { useTheme } from 'next-themes';
import { Button } from './ui/button';
import { Moon, Sun } from 'lucide-react';

const ModeToggle = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className='pr-3'>
      <Button
        size='icon'
        variant='outline'
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? <Moon /> : <Sun />}
      </Button>
    </div>
  );
};

export default ModeToggle;
