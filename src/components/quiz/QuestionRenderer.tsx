import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInRight, SlideInLeft, SlideOutLeft, SlideOutRight } from 'react-native-reanimated';
import { QuizChoiceButton } from './QuizChoiceButton';
import { QuizSlider } from './QuizSlider';
import type { Question, ScaleLabels } from '../../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// QuestionRenderer — Wzorzec strategii
//
// Renderuje odpowiedni widok w zależności od question.type:
// - single → SingleChoiceRenderer (radio)
// - multi  → MultiChoiceRenderer (checkbox, maks. 3)
// - scale  → ScaleRenderer (suwak 1-10)
//
// Animacje slide left/right w zależności od direction.
// ─────────────────────────────────────────────────────────────

const MAX_MULTI_SELECTIONS = 3;

interface Props {
  question: Question;
  selectedAnswerIds: string[];
  onAnswer: (answerIds: string[]) => void;
  direction: 1 | -1;
  /** Klucz do wymuszenia remount przy zmianie pytania */
  questionKey: string;
}

export function QuestionRenderer({
  question,
  selectedAnswerIds,
  onAnswer,
  direction,
  questionKey,
}: Props) {
  const entering = direction === 1
    ? SlideInRight.duration(300).springify().damping(20)
    : SlideInLeft.duration(300).springify().damping(20);

  const exiting = direction === 1
    ? SlideOutLeft.duration(250)
    : SlideOutRight.duration(250);

  const hintText = useMemo(() => {
    switch (question.question_type) {
      case 'single':
        return 'Możesz zaznaczyć jedną odpowiedź';
      case 'multi':
        return `Możesz zaznaczyć maksymalnie ${MAX_MULTI_SELECTIONS} odpowiedzi`;
      case 'scale':
        return 'Przesuń suwak, aby zaznaczyć odpowiedź';
      default:
        return '';
    }
  }, [question.question_type]);

  return (
    <Animated.View
      key={questionKey}
      entering={entering}
      exiting={exiting}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Nagłówek pytania (Obrazek + Treść) */}
        <View style={styles.questionHeaderContainer}>
          {question.media_assets?.file_url && (
            <View style={styles.imageContainer}>
              <Image 
                source={{ uri: question.media_assets.file_url }} 
                style={styles.questionImage} 
                resizeMode="contain" 
              />
            </View>
          )}
          <Text style={styles.questionContent}>{question.content}</Text>
        </View>

        {/* Hint */}
        <Text style={styles.hint}>{hintText}</Text>

        {/* Renderer odpowiedzi */}
        <View style={styles.answersContainer}>
          {question.question_type === 'scale' ? (
            <ScaleRenderer
              question={question}
              selectedAnswerIds={selectedAnswerIds}
              onAnswer={onAnswer}
            />
          ) : (
            <ChoiceRenderer
              question={question}
              selectedAnswerIds={selectedAnswerIds}
              onAnswer={onAnswer}
            />
          )}
        </View>
      </ScrollView>
    </Animated.View>
  );
}

// ── Single & Multi Choice Renderer ──

function ChoiceRenderer({
  question,
  selectedAnswerIds,
  onAnswer,
}: {
  question: Question;
  selectedAnswerIds: string[];
  onAnswer: (answerIds: string[]) => void;
}) {
  const isSingle = question.question_type === 'single';
  const isMulti = question.question_type === 'multi';

  const handlePress = useCallback(
    (answerId: string) => {
      if (isSingle) {
        // Radio — zawsze dokładnie 1
        onAnswer([answerId]);
      } else {
        // Checkbox — toggle, maks. MAX_MULTI_SELECTIONS
        const isSelected = selectedAnswerIds.includes(answerId);
        if (isSelected) {
          onAnswer(selectedAnswerIds.filter((id) => id !== answerId));
        } else if (selectedAnswerIds.length < MAX_MULTI_SELECTIONS) {
          onAnswer([...selectedAnswerIds, answerId]);
        }
        // Jeśli już maks — nie dodawaj (disabled obsługuje QuizChoiceButton)
      }
    },
    [isSingle, selectedAnswerIds, onAnswer],
  );

  const atMaxSelections = isMulti && selectedAnswerIds.length >= MAX_MULTI_SELECTIONS;

  return (
    <>
      {question.answers.map((answer) => (
        <QuizChoiceButton
          key={answer.id}
          label={answer.content}
          selected={selectedAnswerIds.includes(answer.id)}
          onPress={() => handlePress(answer.id)}
          mode={isSingle ? 'single' : 'multi'}
          disabled={atMaxSelections && !selectedAnswerIds.includes(answer.id)}
        />
      ))}
    </>
  );
}

// ── Scale Renderer ──

function ScaleRenderer({
  question,
  selectedAnswerIds,
  onAnswer,
}: {
  question: Question;
  selectedAnswerIds: string[];
  onAnswer: (answerIds: string[]) => void;
}) {
  // Parsuj etykiety z content pierwszej odpowiedzi (JSON)
  const { labels, answersMap } = useMemo(() => {
    const map = new Map<number, string>(); // value → answer_id
    let parsedLabels: ScaleLabels = { value: 1, start: '', mid: '', end: '' };

    for (const answer of question.answers) {
      try {
        const parsed = JSON.parse(answer.content);
        if (parsed.start) {
          parsedLabels = parsed;
        }
        if (parsed.value !== undefined) {
          map.set(parsed.value, answer.id);
        }
      } catch {
        // Fallback — odpowiedź nie jest JSON
      }
    }

    return { labels: parsedLabels, answersMap: map };
  }, [question.answers]);

  // Oblicz aktualną wartość z wybranej odpowiedzi
  const currentValue = useMemo(() => {
    if (selectedAnswerIds.length === 0) return null;
    const selectedId = selectedAnswerIds[0];
    for (const [value, id] of answersMap.entries()) {
      if (id === selectedId) return value;
    }
    return null;
  }, [selectedAnswerIds, answersMap]);

  const handleValueChange = useCallback(
    (value: number) => {
      const answerId = answersMap.get(value);
      if (answerId) {
        onAnswer([answerId]);
      }
    },
    [answersMap, onAnswer],
  );

  return (
    <QuizSlider
      labels={labels}
      min={1}
      max={10}
      value={currentValue}
      onValueChange={handleValueChange}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 20,
  },
  questionHeaderContainer: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: 8,
  },
  imageContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 16,
  },
  questionImage: {
    width: 150,
    aspectRatio: 1,
  },
  questionContent: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    lineHeight: 30,
    textAlign: 'left',
  },
  hint: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
    marginBottom: 28,
    fontStyle: 'italic',
  },
  answersContainer: {
    flex: 1,
  },
});
