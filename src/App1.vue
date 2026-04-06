
<!-- Vue app uses composition API in Create Vue -->

<!-- long form -->

<!--
<script>
  // ref module used to render attribute as reactive/dynamic
  import { ref } from 'vue';

  // export default is used to access data/methods in template
  export default {
    setup() {
      const name = ref('John');
      const status = ref('active');
      const tasks = ref(['task 1', 'task 2', 'task 3']);

      const toggleStatus = () => {
        // .value is used instead of .this for reactive attributes
        if(status.value == 'active'){
          status.value = 'pending';
        }
        else if(status.value == 'pending'){
          status.value = 'inactive';
        }
        else {
          status.value = 'active'
        }
      };

      return {
        name,
        status,
        tasks,
        toggleStatus,
      };
    },
  };
</script>
-->

<!-- short form -->

<script setup>
  // ref module used to render attributed as reactive/dynamic
  import { ref, onMounted } from 'vue';
  
   
  const name = ref('John');
  const status = ref('active');
  const tasks = ref(['task 1', 'task 2', 'task 3']);
  const newTask = ref('');

  const toggleStatus = () => {
    // .value is used instead of .this for reactive attributes
    if(status.value == 'active'){
      status.value = 'pending';
    }
    else if(status.value == 'pending'){
      status.value = 'inactive';
    }
    else {
      status.value = 'active'
    }
  };

  const addTask = () => {
    if(newTask.value.trim() != ''){
      tasks.value.push(newTask.value);
      newTask.value = '';
    }
  };

  const deleteTask = (index) => {
    tasks.value.splice(index, 1);
  };

  onMounted(async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      const data = await response.json();
      tasks.value = data.map((task) => task.title);
    } catch (error) {
      console.log('Error fetching tasks');
    }
  });

</script>

<template>
    <h1>{{ name }}</h1>
    <!-- v-if tags allow for selection constructs in template-->
    <p v-if="status === 'active'">User is active</p>
    <p v-else-if="status === 'pending'">User is pending</p>
    <p v-else>User is inactive</p>

    <form @submit.prevent="addTask">
      <label for="newTask">Add Task</label>
      <input type="text" name="newTask" id="newTask" v-model="newTask">
      <button type="submit">Submit</button>
    </form>

    <h3>Tasks: </h3>
    <ul>
      <!-- v-for tags allow for looping constructs in template-->
      <li v-for="(task, index) in tasks" :key="task">
        <span>
          {{ task }}
        </span>
        <button @click="deleteTask(index)">delete</button>
      </li>
    </ul>
    <br>

    <!-- v-on tags are used for events-->
      <!--<button v-on:click="toggleStatus">Change Status</button> -->
    <button @click="toggleStatus">Change Status</button>
</template>

<style scoped>
</style>