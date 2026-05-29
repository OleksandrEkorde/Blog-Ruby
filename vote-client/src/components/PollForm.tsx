import { useState } from 'react';
import { api } from '../api';
import { Poll } from '../types';

interface PollFormProps {
  existingPoll?: Poll;
  onPollCreated?: (poll: Poll) => void;
  onCancel: () => void;
}

const PollForm = ({ existingPoll, onPollCreated, onCancel }: PollFormProps) => {
  const [title, setTitle] = useState(existingPoll?.title || '');
  const [options, setOptions] = useState<string[]>(
    existingPoll ? Array.from(new Set(existingPoll.votes.map((v) => v.option))) : ['', '']
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!existingPoll;

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, '']);
  };

  const removeOption = (index: number) => {
    if (options.length <= 2) return;
    const newOptions = [...options];
    newOptions.splice(index, 1);
    setOptions(newOptions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Poll title is required');
      return;
    }


    const validOptions = options.filter(o => o.trim() !== '');
    if (validOptions.length < 2) {
      setError('At least 2 valid options are required');
      return;
    }
    
    try {
      setIsSubmitting(true);
      setError('');
      
      const endpoint = isEditing ? `/polls/${existingPoll.id}` : '/polls';
      const method = isEditing ? 'put' : 'post';
      
      const response = await api[method](endpoint, {
        poll: {
          title,
          options: validOptions
        }
      });
      
      if (onPollCreated) {
        onPollCreated(response.data);
      }
    } catch (err) {
      setError('Failed to save poll. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!isEditing || !window.confirm('Are you sure you want to delete this poll?')) return;
    
    try {
      setIsSubmitting(true);

      await api.delete(`/polls/${existingPoll.id}`);
      
      if (onPollCreated) {
        onPollCreated({ id: -1, title: '', votes: [] } as Poll);
      } else {
        onCancel();
      }
    } catch (err) {
      setError('Failed to delete poll. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="poll-form">
      <h2>{isEditing ? 'Редагувати голосування' : 'Створити нове голосування'}</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="poll-title">Питання голосування</label>
          <input
            id="poll-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введіть ваше питання тут"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <label>Варіанти відповідей</label>
          {options.map((option, index) => (
            <div key={index} className="option-row">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Варіант ${index + 1}`}
                disabled={isSubmitting}
              />
              {options.length > 2 && (
                <button 
                  type="button" 
                  onClick={() => removeOption(index)}
                  disabled={isSubmitting}
                  className="remove-btn"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          
          <button 
            type="button" 
            onClick={addOption}
            disabled={isSubmitting}
            className="add-option-btn"
          >
            + Додати ще варіант
          </button>
        </div>
        
        <div className="button-group">
          <button 
            type="button" 
            onClick={onCancel}
            disabled={isSubmitting}
            className="cancel-btn"
          >
            Скасувати
          </button>
          
          {isEditing && (
            <button 
              type="button" 
              onClick={handleDelete}
              disabled={isSubmitting}
              className="delete-btn"
            >
              Видалити
            </button>
          )}
          
          <button 
            type="submit"
            disabled={isSubmitting}
            className="save-btn"
          >
            {isSubmitting ? 'Зберігається...' : isEditing ? 'Оновити' : 'Створити'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PollForm;
