<template>
    <div>
        <h1>Words</h1>
        <!-- Test -->
        <!-- <div style="margin-bottom: 1rem">
            <button class="ui primary button" v-if="readyWords.length >= 1" @click="startTest">Start Test</button>
            <span v-else class="ui small muted">Add at least one word with English, German and Vietnamese to enable tests.</span>
        </div> -->
        <div style="margin-bottom: 1rem">
        <div 
            class="start-test-box" 
            v-if="readyWords.length >= 1" 
            @click="startTest"
        >
        </div>

        <span v-else class="ui small muted">
            Add at least one word with English, German and Vietnamese to enable tests.
        </span>
        </div>
        <table id="words" class="ui celled compact table">
            <thead>
                <tr>
                    <th>English</th>
                    <th>German</th>
                    <th>Vietnamese</th>
                    <th colspan="3">Action</th>
                </tr>
            </thead>
            <tr v-for="(word, i) in words" :key="i">
                <td>{{ word.english }}</td>
                <td>{{ word.german }}</td>
                <td>{{ word.vietnamese }}</td>
                <td width="75" class="center aligned">
                <router-link :to="{name: 'show', params: {id: word._id}}">Show</router-link>
                </td>
                <td width="75" class="center aligned">
                <router-link :to="{name: 'edit', params: {id: word._id}}">Edit</router-link>
                </td>
                <td width="75" class="center aligned" @click.prevent="onDestroy(word._id)">
                <a :href="`/words/${word._id}`">Destroy</a></td>
            </tr>
        </table>
    </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default{
    name: 'words',
    data(){
        return {
            words: []
        }
    },
    //Test
    computed: {
        // words that have all three languages filled
        readyWords() {
            const list = this.words || [];
            return list.filter(w => w && w.english && w.german && w.vietnamese);
        }
    },
    methods: {
        async onDestroy(id) {
            const sure = window.confirm('Are you sure you want to delete this word?');
            if (!sure) {
                return;
            }
            await api.deleteWord(id);
            this.flash('Word deleted successfully!', 'success');
            const newWords = this.words.filter((word) => word._id !== id);
            this.words = newWords;
        }
        ,
        // Test 
        startTest() {
            // navigate to test page (component will fetch words itself)
            this.$router.push('/test');
        }
    },
    async mounted(){
        this.words = await api.getWords();
    }
};
</script>