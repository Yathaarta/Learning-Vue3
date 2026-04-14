<template>
    <div>
        <h2 class="text-2xl mb-4">General</h2>

        <form class="space-y-4 mx-auto" @submit.prevent>
            <div>
                <label>Username</label>
                <input type="text" v-model="general.username" />
            </div>

            <div>
                <label>Email</label>
                <input type="email" v-model="general.email" />
            </div>

            <div>
                <label>About Me</label>
                <textarea v-model="general.about"></textarea>
            </div>

            <div>
                <label>Gender</label>
                <label>
                    <input type="radio" name="gender" id="choice1" value="male" v-model="general.gender" />
                    <span>Male</span>
                </label>
                <label>
                    <input type="radio" name="gender" id="choice2" value="female" v-model="general.gender" />
                    <span>Female</span>
                </label>
                <label>
                    <input type="radio" name="gender" id="choice3" value="other" v-model="general.gender" />
                    <span>Other</span>
                </label>
            </div>

            <div>
                <label>Country</label>
                <select v-model="general.country">
                    <option>USA</option>
                    <option>Canada</option>
                    <option>UK</option>
                </select>
            </div>

            <button type="submit" @click="save()" class="btn-primary">Save</button>
        </form>
    </div>
</template>

<script setup>
import { useSettings } from '@/composables/useSettings';
import { ref } from 'vue';
import { useToastNotifications } from '@/composables/useToastNotifications';

const { general } = useSettings()

const anum = ref(0)

const { addToastNotifications } = useToastNotifications()

const save = () => {
    addToastNotifications('General Settings Saved')
}

</script>