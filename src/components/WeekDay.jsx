import { Paper, Text } from '@mantine/core'


function WeekDay() {
 // Array of day names
 const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']


 // Get today's date
 const today = new Date()


 // Get day of week (0-6, where 0 is Sunday)
 const dayNumber = today.getDay()


 // Get day name from array
 const dayName = days[dayNumber]


 return (
   <Paper className= "weekday" w="sm" p="lg" radius="md" withBorder style={{ textAlign: 'center', marginBottom: '2rem', marginLeft:'0%', paddingLeft: '100%'}}>
     <Text size="sm" c="#FFE600" mb={4}>Today is</Text>
     <Text size="xl" fw={700} c="#FFE600">{dayName}</Text>
   </Paper>
 )
}


export default WeekDay
