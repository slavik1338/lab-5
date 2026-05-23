import * as React from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { quiz } from '../quizData';
import { AppDispatch, RootState } from '../../store';
import { resetLists } from './quizSlice';
import Matching from './Matching';
import Sorting from './Sorting';

function shuffleArray(items: string[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function makeInitialLists() {
  return quiz.map((item) => {
    if (item.type === 'S') {
      return shuffleArray(item.tasks.map((task) => task.question));
    }

    return shuffleArray(item.tasks.map((task) => task.answer));
  });
}

function Quiz() {
  const dispatch = useDispatch<AppDispatch>();
  const lists = useSelector((state: RootState) => state.lists.lists);
  const [showResults, setShowResults] = React.useState(false);

  React.useEffect(() => {
    dispatch(resetLists(makeInitialLists()));
  }, [dispatch]);

  const handleCheck = () => {
    setShowResults(true);
  };

  const handleRestart = () => {
    setShowResults(false);
    dispatch(resetLists(makeInitialLists()));
  };

  const getCorrectAnswers = (quizIndex: number) => {
    const currentQuiz = quiz[quizIndex];
    const userItems = lists[quizIndex] || [];

    if (currentQuiz.type === 'S') {
      const rightOrder = [...currentQuiz.tasks]
        .sort((a, b) => Number(a.answer) - Number(b.answer))
        .map((task) => task.question);

      return rightOrder.reduce((count, item, index) => (userItems[index] === item ? count + 1 : count), 0);
    }

    return currentQuiz.tasks.reduce(
      (count, task, index) => (userItems[index] === task.answer ? count + 1 : count),
      0,
    );
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {quiz.map((item, index) => (
        <Box key={item.id} component="section" sx={{ m: 2, p: 2 }}>
          <Typography variant="h5" gutterBottom>
            {index + 1}. {item.title}
          </Typography>
          {item.type === 'M' ? <Matching index={index} tasks={item.tasks} /> : <Sorting index={index} tasks={item.tasks} />}
        </Box>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'space-around', gap: 2, flexWrap: 'wrap', my: 3 }}>
        <Button variant="contained" onClick={handleCheck}>
          Проверить
        </Button>
        <Button variant="contained" onClick={handleRestart}>
          Начать снова
        </Button>
      </Box>

      {showResults && (
        <Box sx={{ textAlign: 'center', my: 3 }}>
          <Typography variant="h5" gutterBottom>
            Результаты теста
          </Typography>
          {quiz.map((item, index) => {
            const correctAnswers = getCorrectAnswers(index);
            const isAllCorrect = correctAnswers === item.tasks.length;

            return (
              <Typography key={item.id} variant="body1">
                Задание {index + 1}.{' '}
                {isAllCorrect ? 'Все ответы верные.' : `Верных ответов: ${correctAnswers}.`}
              </Typography>
            );
          })}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;
