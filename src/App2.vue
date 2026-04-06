
<!-- Vue app uses options API in Create Vue -->
 
<script>
  // export default is used to access data/methods in template when using Options API
  export default {
    data() {
      return {
        name: 'John Doe',
        status: true,
        status2: 'active',
        tasks: ['task 1', 'task 2', 'task 3'],
        link: "https://google.com"
      };
    },
    methods: {
      toggleStatus() {
        if(this.status2 == 'active'){
          this.status2 = 'pending';
        }
        else if(this.status2 == 'pending'){
          this.status2 = 'inactive';
        }
        else {
          this.status2 = 'active'
        }
      },
    }
  };
</script>

<template>
    <h1>{{ name }}</h1>
    <!-- v-if tags allow for selection constructs in template-->
    <p v-if="status2 === 'active'">User is active</p>
    <p v-else-if="status2 === 'pending'">User is pending</p>
    <p v-else>User is inactive</p>

    <h3>Tasks: </h3>
    <ul>
      <!-- v-for tags allow for looping constructs in template-->
      <li v-for="task in tasks" :key="task">{{ task }}</li>
    </ul>
    <!-- v-bind tags allow for binding a data item to an attribute-->
      <!--<a v-bind:href="link">Click for Google</a> -->
    <a :href="link">Click for Google</a>
    <br>

    <!-- v-on tags are used for events-->
      <!--<button v-on:click="toggleStatus">Change Status</button> -->
    <button @click="toggleStatus">Change Status</button>
</template>

<style scoped>
</style>