<template>
    <form action="#" @submit.prevent="onSubmit">
        <p v-if="errorsPresent" class="error">{{ errorMessage }}</p>

        <div class="ui labeled input fluid">
            <div class="ui label">
                <i class="united kingdom flag"></i>English
            </div>
            <input type="text" placeholder="Enter word..." v-model="word.english" @input="sanitizeInput('english')"/>
        </div>    

        <div class="ui labeled input fluid">
            <div class="ui label">
                <i class="germany flag"></i>German
            </div>
            <input type="text" placeholder="Enter word..." v-model="word.german" @input="sanitizeInput('german')"/>
        </div>

        <!-- third language -->
        <div class="ui labeled input fluid">
            <div class="ui label">
                <i class="vietnam flag"></i>Vietnamese
            </div>
            <input type="text" placeholder="Enter word..." v-model="word.vietnamese" @input="sanitizeInput('vietnamese')"/>
        </div>


        <button class="positive ui button">Submit</button>
    </form>
</template>

<script>
export default {
    name: "word-form",
    props: {
        word: {
            type: Object,
            required: false,
            default: () => {
                return {
                    german: '',
                    english: '',
                    vietnamese: ''
                };
            }
        }
    },
    methods: {
        hasLetter(s) {
            if (!s) return false;
            try {
                return /\p{L}/u.test(s);
            } catch (e) {
                return /[A-Za-z]/.test(s);
            }
        },
        isValidWord(s) {
            if (s === undefined || s === null) return false;
            const t = String(s).trim();
            if (t.length === 0) return false; // empty or spaces only
            if (/\d/.test(t)) return false; // contains any digit -> invalid
            if (!this.hasLetter(t)) return false; // must contain at least one letter
            return true;
        },
        sanitizeInput(field) {
            // remove any digits from the input as the user types
            if (!field) return;
            const val = String(this.word[field] || '');
            // remove digits, collapse multiple spaces to single, preserve leading/trailing spacing until submit
            const cleaned = val.replace(/\d+/g, '').replace(/\s+/g, ' ');
            this.$set(this.word, field, cleaned);
        },
        onSubmit: function() {
            const english = this.word.english;
            const german = this.word.german;
            const vietnamese = this.word.vietnamese;

            if (!this.isValidWord(english) || !this.isValidWord(german) || !this.isValidWord(vietnamese)) {
                this.errorsPresent = true;
                this.errorMessage = 'Please enter valid words for all fields (no empty/space-only or numbers-only).';
                return;
            }

            // emit trimmed values to avoid leading/trailing spaces
            const payload = {
                ...this.word,
                english: String(english).trim(),
                german: String(german).trim(),
                vietnamese: String(vietnamese).trim()
            };
            this.errorsPresent = false;
            this.errorMessage = '';
            this.$emit('createOrUpdate', payload);
        }
    },
    data() {
        return {
            errorsPresent: false,
            errorMessage: ''
        };
    }
};
</script>

<style scoped>
/* prominent red warning for invalid form input */
.error {
    color: #a94442;
    background: #f2dede;
    border: 1px solid #ebccd1;
    padding: 0.5rem;
    border-radius: 4px;
}
</style>