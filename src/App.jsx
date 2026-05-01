import { useMemo, useState } from 'react';
import { questions } from './questions';

const titles = [
  {
    min: 0,
    max: 3,
    name: '旧厂街の旅行者',
    comment: '高啓強の魚を買ったこともない。ドラマを見たのかすら怪しい。まずドラマを見ましょう。',
  },
  {
    min: 4,
    max: 7,
    name: '唐小虎のパシリ',
    comment: '焼きそばパン買ってこい。最初の3話で×されるタイプ。生きるためにもっと頑張ろう。',
  },
  {
    min: 8,
    max: 11,
    name: '陳書婷公認・強盛集団若手の星',
    comment: '大嫂に「使える」と認められた。ただし油断すると消される。さらに上を目指せ。',
  },
  {
    min: 12,
    max: 14,
    name: '指導チームのホープ',
    comment: 'チーム長とプールで裸の付き合いができる。信頼の証だ！',
  },
  {
    min: 15,
    max: 19,
    name: '京海市政協委員級',
    comment: '茶楼で高啓強と同じテーブルに座れる存在。真相までもう少し！',
  },
  {
    min: 20,
    max: 20,
    name: '安欣の戦友',
    comment: '安欣から命を預けられる存在。これからも京海の安寧を守れ！',
  },
];

function getResultTitle(score) {
  return titles.find((title) => score >= title.min && score <= title.max);
}

function App() {
  const [screen, setScreen] = useState('top');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState('');
  const [answers, setAnswers] = useState([]);
  const [copied, setCopied] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedChoice !== '';
  const score = answers.filter((answer) => answer.isCorrect).length;
  const percentage = Math.round((score / questions.length) * 100);
  const resultTitle = getResultTitle(score);

  const shareText = useMemo(() => {
    const titleName = resultTitle?.name ?? '';
    const titleComment = resultTitle?.comment ?? '';
    const appUrl = window.location.href;
    return `「狂飆検定」で20問中${score}問正解しました！\n称号：${titleName}\n${titleComment}\n\nあなたもチャレンジ！ #狂飆検定\n${appUrl}`;
  }, [resultTitle, score]);

  const startQuiz = () => {
    setScreen('quiz');
    setCurrentIndex(0);
    setSelectedChoice('');
    setAnswers([]);
    setCopied(false);
  };

  const chooseAnswer = (choice) => {
    if (isAnswered) {
      return;
    }

    const isCorrect = choice === currentQuestion.answer;
    setSelectedChoice(choice);
    setAnswers((previous) => [
      ...previous,
      {
        question: currentQuestion.question,
        selected: choice,
        correct: currentQuestion.answer,
        isCorrect,
      },
    ]);
  };

  const goNext = () => {
    if (currentIndex === questions.length - 1) {
      setScreen('result');
      setCopied(false);
      return;
    }

    setCurrentIndex((index) => index + 1);
    setSelectedChoice('');
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const openShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (screen === 'top') {
    return (
      <main className="appShell topScreen">
        <section className="signBoard heroPanel" aria-labelledby="app-title">
          <div className="tileCap" aria-hidden="true" />
          <div className="vine topRight" aria-hidden="true" />
          <div className="sealStars" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="eyebrow">20問・4択・ネタバレあり</p>
          <h1 id="app-title">狂飆検定</h1>
          <p className="subcopy">あなたはどこまで京海を覚えている？</p>
          <div className="dotDivider" aria-hidden="true" />
          <p className="lead">見返した人ほど強いかも。20問でチャレンジ！</p>
          <button className="primaryButton startButton" type="button" onClick={startQuiz}>
            スタート
          </button>
        </section>
        <p className="fanmade">非公式ファン企画</p>
      </main>
    );
  }

  if (screen === 'result') {
    return (
      <main className="appShell resultScreen">
        <section className="signBoard resultPanel" aria-labelledby="result-title">
          <div className="miniOrnaments" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="eyebrow">検定結果</p>
          <h1 id="result-title">狂飆検定 結果</h1>

          <div className="scoreGrid">
            <div>
              <span>正解数</span>
              <strong>
                {score} / {questions.length}
              </strong>
            </div>
            <div>
              <span>正答率</span>
              <strong>{percentage}%</strong>
            </div>
          </div>

          <div className="titleBox">
            <span>称号</span>
            <strong>{resultTitle.name}</strong>
            <p>{resultTitle.comment}</p>
          </div>

          <label className="shareBox">
            <span>SNSシェア用テキスト</span>
            <textarea readOnly value={shareText} rows="5" />
          </label>

          <div className="buttonRow">
            <button className="primaryButton" type="button" onClick={copyResult}>
              {copied ? 'コピーしました' : '結果をコピー'}
            </button>
            <button className="ghostButton" type="button" onClick={openShare}>
              Xでシェア
            </button>
            <button className="softButton" type="button" onClick={startQuiz}>
              もう一度挑戦
            </button>
          </div>
          <p className="fanmade inPanel">非公式ファン企画</p>
        </section>
      </main>
    );
  }

  return (
    <main className="appShell quizScreen">
      <section className="signBoard quizPanel" aria-labelledby="question-title">
        <div className="quizHeader">
          <div>
            <p className="eyebrow">狂飆検定</p>
            <strong>Q{currentIndex + 1} / {questions.length}</strong>
          </div>
          <div className="progressText">{Math.round(((currentIndex + 1) / questions.length) * 100)}%</div>
        </div>

        <div className="progressTrack" aria-hidden="true">
          <span style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
        </div>

        <h1 id="question-title">{currentQuestion.question}</h1>

        <div className="choiceList">
          {currentQuestion.choices.map((choice, index) => {
            const isCorrectChoice = choice === currentQuestion.answer;
            const isSelected = choice === selectedChoice;
            let stateClass = '';

            if (isAnswered && isCorrectChoice) {
              stateClass = ' correct';
            } else if (isAnswered && isSelected) {
              stateClass = ' incorrect';
            }

            return (
              <button
                className={`choiceButton${stateClass}`}
                type="button"
                key={choice}
                onClick={() => chooseAnswer(choice)}
                disabled={isAnswered}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {choice}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className={`answerBox ${selectedChoice === currentQuestion.answer ? 'isCorrect' : 'isIncorrect'}`}>
            <strong>{selectedChoice === currentQuestion.answer ? '正解' : '不正解'}</strong>
            <p>
              正解は「{currentQuestion.answer}」。{currentQuestion.explanation}
            </p>
            <button className="primaryButton" type="button" onClick={goNext}>
              {currentIndex === questions.length - 1 ? '結果を見る' : '次の問題へ'}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
