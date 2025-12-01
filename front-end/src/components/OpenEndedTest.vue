<template>
  <div class="open-ended-test ui segment">

    <div>Question {{ currentIndex + 1 }} / {{ questions.length }}</div>

    <div class="prompt" style="margin:.8rem 0">
      <small>{{ labelFor(current.promptLang) }}</small>
      <h2>{{ current.promptText }}</h2>
      <small>Type the {{ labelFor(current.targetLang) }}</small>
    </div>

    <div class="input-section">
      <input
        v-model="userInput"
        type="text"
        placeholder="Type your answer..."
        @keyup.enter="onSubmit"
        :disabled="showFeedback"
      />
      <button
        class="ui button"
        @click="onSubmit"
        :disabled="showFeedback || !userInput.trim()"
      >
        Submit
      </button>
    </div>

    <div v-if="showFeedback" class="feedback" :class="{ correct: isCorrect }">
      <div v-if="isCorrect" class="ui message positive">
        <i class="check icon"></i> Correct!
      </div>
      <div v-else class="ui message negative">
        <i class="x icon"></i> Incorrect. The answer is: <strong>{{ current.correctText }}</strong>
      </div>
    </div>

    <div v-if="showFeedback" class="ui divider"></div>

    <button
      v-if="showFeedback"
      class="ui button"
      @click="next"
    >
      {{ currentIndex < questions.length - 1 ? 'Next Question' : 'Finish' }}
    </button>

  </div>
</template>

<script>
export default {
  name: "OpenEndedTest",
  props: {
    words: { type: Array, required: true }
  },

  data() {
    return {
      questions: [],
      currentIndex: 0,
      score: 0,
      userInput: "",
      showFeedback: false,
      isCorrect: false,
      startTime: null,
      endTime: null
    };
  },

  computed: {
    current() {
      return this.questions[this.currentIndex];
    }
  },

  created() {
    this.questions = this.buildQuestions(this.words);
    this.startTime = Date.now();
  },

  methods: {
    labelFor(lang) {
      return { english: "English", german: "German", vietnamese: "Vietnamese" }[lang];
    },

    buildQuestions(readyWords) {
      const langs = ["english", "german", "vietnamese"];
      return readyWords.map(w => {
        const promptLang = langs[Math.floor(Math.random() * 3)];
        const targetLang = langs.filter(x => x !== promptLang)[Math.floor(Math.random() * 2)];

        const promptText = w[promptLang];
        const correctText = w[targetLang];

        return { promptLang, targetLang, promptText, correctText };
      });
    },

    onSubmit() {
      if (this.showFeedback || !this.userInput.trim()) return;

      const userAnswer = String(this.userInput).trim().toLowerCase();
      const correctAnswer = String(this.current.correctText).trim().toLowerCase();

      this.isCorrect = userAnswer === correctAnswer;

      if (this.isCorrect) {
        this.score++;
      }

      this.showFeedback = true;
    },

    next() {
      this.showFeedback = false;
      this.userInput = "";
      this.isCorrect = false;

      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++;
      } else {
        this.finish();
      }
    },

    finish() {
      this.endTime = Date.now();
      const seconds = Math.floor((this.endTime - this.startTime) / 1000);

      this.$emit("finished", {
        score: this.score,
        time: seconds
      });
    }
  }
};
</script>

<style scoped>
.input-section {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}

.input-section input {
  flex: 1;
  padding: 0.75rem;
  font-size: 1rem;
}

.input-section button {
  min-width: 100px;
}

.feedback {
  margin: 1rem 0;
}

.correct {
  color: #21ba45;
}
</style>
