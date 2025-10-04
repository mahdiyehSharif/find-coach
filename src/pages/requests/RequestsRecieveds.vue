<template>
    <div>
        <base-dialog :show="!!error" title="An error occured." @close="handleError">
            <p>{{ error }}</p>
        </base-dialog>
        <section>
            <base-card>
                <header>
                    <h2>Requsts Recieved.</h2>
                </header>
                <base-spinner v-if="isLoading"></base-spinner>
                <ul v-else-if="hasRequests && !isLoading">
                    <requsts-item v-for="req in recievedRequests" :key="req.id" :email="req.userEmail"
                        :message="req.message"> {{ req }}</requsts-item>
                </ul>
                <h3 v-else>You have not recieved any request yet!</h3>
            </base-card>
        </section>
    </div>
</template>

<script>
import RequstsItem from '@/components/requests/RequstsItem.vue';

export default {
    components: {
        RequstsItem
    },
    data() {
        return {
            isLoading: false,
            error: null
        }
    },
    computed: {
        recievedRequests() {
            return this.$store.getters['requests/requests'];
        },
        hasRequests() {
            return this.$store.getters['requests/hasRequst']
        }
    },
    create() {
        this.loadRequests();
    },
    methods: {
        async loadRequests() {
            this.isLoading = true
            try {
                await this.$store.dispatch('requests/fetchRequests')
            } catch (error) {
                this.error = error.message || 'Something failed.'
            }
            this.isLoading = false
        },
        handleError() {
            this.error = null
        }
    }
}
</script>

<style scoped>
header {
    text-align: center;
}

ul {
    list-style: none;
    margin: 2rem auto;
    padding: 0;
    max-width: 30rem;
}

h3 {
    text-align: center;
}
</style>
