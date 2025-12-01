<template>
  <div class="multiple-choice-test ui segment">

    <div>Question {{ currentIndex + 1 }} / {{ questions.length }}</div>

    <div class="prompt" style="margin:.8rem 0">
      <small>{{ labelFor(current.promptLang) }}</small>
      <h2>{{ current.promptText }}</h2>
      <small>Choose the {{ labelFor(current.targetLang) }}</small>
    </div>

    <div class="choices">
      <button
        v-for="(c, i) in current.choices"
        :key="i"
        class="ui fluid button"
        :class="choiceClass(i, c)"
        @click="onChoose(i)"
      >
        {{ c.text }}
      </button>
    </div>

  </div>
</template>

<script>
export default {
  name: "MultipleChoiceTest",
  props: {
    words: { type: Array, required: true }
  },

  data() {
    return {
      questions: [],
      currentIndex: 0,
      score: 0,
      selectedIndex: null,
      showFeedback: false,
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

    choiceClass(i, choice) {
      if (!this.showFeedback) return "";
      if (choice.isCorrect) return "positive";
      if (this.selectedIndex === i) return "negative";
      return "";
    },

    buildQuestions(readyWords) {
      const langs = ["english", "german", "vietnamese"];
      return readyWords.map(w => {
        const promptLang = langs[Math.floor(Math.random() * 3)];
        const targetLang = langs.filter(x => x !== promptLang)[Math.floor(Math.random() * 2)];

        const promptText = w[promptLang];
        const correctText = w[targetLang];

        // distractor from another random word
        const others = readyWords.filter(x => x._id !== w._id);
        let distractor = "";
        if (others.length) {
          const r = others[Math.floor(Math.random() * others.length)];
          distractor = r[targetLang] || correctText;
        }

        const choices = this.shuffle([
          { text: correctText, isCorrect: true },
          { text: distractor, isCorrect: false }
        ]);

        return { promptLang, targetLang, promptText, choices };
      });
    },

    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },

    onChoose(i) {
      if (this.showFeedback) return;

      this.selectedIndex = i;
      this.showFeedback = true;

      if (this.current.choices[i].isCorrect) {
        this.score++;
      }

      setTimeout(() => this.next(), 2000);
    },

    next() {
      this.showFeedback = false;
      this.selectedIndex = null;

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
