<template>
  <div class="test-page">

    <!-- Leave-confirmation modal -->
    <div v-if="showLeaveModal" class="leave-modal">
      <div class="leave-modal-inner ui segment">
        <h3>Warning</h3>
        <p>Leaving this page will end your test.
           Do you want to continue test?</p>

        <div style="margin-top:.8rem">
          <button class="ui primary button" @click="leaveContinue">
            Yes, continue test
          </button>
          <button class="ui button" @click="leaveCancel">
            No, end test and leave
          </button>
        </div>
      </div>
    </div>

    <h1>Vocabulary Test</h1>

    <div v-if="loading">Loading...</div>

    <div v-else-if="!readyWords.length">
      <p>Add at least one word with English, German and Vietnamese to enable tests.</p>
      
      <router-link to="/words" class="ui button">Go to Words</router-link>
    </div>

    <!-- Choose test type -->
    <div v-else-if="mode === 'selectType'">
      <div class="ui message">
        <h3>Choose Test Type</h3>
        <p>Select how you want to be tested:</p>
        <div style="margin-top:1rem">
          <button class="ui primary button" @click="selectTestType('multipleChoice')">
            <i class="list icon"></i> Multiple Choice
          </button>
          <button class="ui primary button" @click="selectTestType('openEnded')">
            <i class="keyboard icon"></i> Type the Answer
          </button>
        </div>
        <div style="margin-top:1rem">
          <router-link to="/words" class="ui button">Cancel</router-link>
        </div>
      </div>
    </div>

    <!-- Start confirmation -->
    <div v-else-if="mode === 'pending'">
      <div class="ui message">
        <h3>Are you ready for testing?</h3>
        <p>Test Type: <strong>{{ testType === 'multipleChoice' ? 'Multiple Choice' : 'Type the Answer' }}</strong></p>
        <p>The test will use all vocabulary entries that have English,
           German and Vietnamese filled.</p>

        <button class="ui primary button" @click="startConfirmed">Yes, start</button>
        <button class="ui button" @click="goBackToTypeSelect">Change Type</button>
      </div>
    </div>

    <!-- Multiple Choice Test -->
    <multiple-choice-test
      v-else-if="mode === 'running' && testType === 'multipleChoice'"
      :words="readyWords"
      @finished="onFinish"
      @exit="goBack"
    />

    <!-- Open Ended Test -->
    <open-ended-test
      v-else-if="mode === 'running' && testType === 'openEnded'"
      :words="readyWords"
      @finished="onFinish"
      @exit="goBack"
    />

    <!-- Finished Screen -->
    <div v-else-if="mode === 'finished'" class="ui message">
      <h3>Test Finished</h3>
      <p>Score: <strong>{{ lastScore }}</strong> / {{ readyWords.length }}</p>
      <p>Time: <strong>{{ lastTime }}</strong> seconds</p>

      <button class="ui primary button" @click="retry">Retry</button>
      <router-link to="/words" class="ui button">Back to Words</router-link>
    </div>

  </div>
</template>

<script>
import { api } from '../helpers/helpers';
import MultipleChoiceTest from '../components/MultipleChoiceTest.vue';
import OpenEndedTest from '../components/OpenEndedTest.vue';

export default {
  name: "TestPage",
  components: { MultipleChoiceTest, OpenEndedTest },

  beforeRouteLeave(to, from, next) {
    if (this.mode === 'running') {
      this._pendingLeaveNext = next;
      this.showLeaveModal = true;
    } else {
      next();
    }
  },

  data() {
    return {
      loading: true,
      readyWords: [],
      mode: 'selectType',  // selectType | pending | running | finished
      testType: null,      // multipleChoice | openEnded

      lastScore: 0,
      lastTime: 0,

      // leave modal state
      showLeaveModal: false,
      _pendingLeaveNext: null
    };
  },

  async created() {
    try {
      const words = await api.getWords();
      this.readyWords = (words || []).filter(
        w => w.english && w.german && w.vietnamese
      );
    } finally {
      this.loading = false;
    }
  },

  methods: {
    selectTestType(type) {
      this.testType = type;
      this.mode = 'pending';
    },

    goBackToTypeSelect() {
      this.mode = 'selectType';
      this.testType = null;
    },

    startConfirmed() {
      this.mode = 'running';
    },

    retry() {
      this.mode = 'pending';
    },

    goBack() {
      this.$router.push('/words');
    },

    onFinish(payload) {
      this.lastScore = payload.score;
      this.lastTime = payload.time;
      this.mode = 'finished';
    },

    // Leave modal actions
    leaveContinue() {
      this.showLeaveModal = false;
      this._pendingLeaveNext(false);
      this._pendingLeaveNext = null;
    },

    leaveCancel() {
      this.showLeaveModal = false;
      const next = this._pendingLeaveNext;
      this._pendingLeaveNext = null;
      next(); // allow navigation
    }
  }
};
</script>
<style>
.leave-modal .leave-modal-inner h3 {
  color: red; /* Make the warning heading red */
}
</style>

