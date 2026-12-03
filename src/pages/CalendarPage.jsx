import { Container, Title, Text, Paper } from '@mantine/core'
import './CalendarPage.css'




function CalendarPage() {
 return (
   <Container size="xl" py="xl">
     <Title order={2} ta="center" mb="md">Calendar & Deadlines</Title>
     <Text ta="center" c="dimmed" mb="xl">
       Your Canvas assignments automatically sync to this calendar. Never miss a deadline!
     </Text>




     <Paper shadow="sm" p="md" radius="md" withBorder>
       <div className="calendar-container">
<iframe className="google-calendar" src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FDenver&showPrint=0&src=d2lsbGlhbS5jaGVzc2VyQGphamFncy5jb20&src=Y182N2JkYTA3ZDA5NDU0Y2ZkN2ExNzEyZjEzOWMxMTRmZTA1ZThlOGM1MjUxODJlMzdmMWU2MWE0N2NmZTkzNWQ3QGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&src=bjU3ZzFtYjA5OGQzazJyN25ubjA1ZHFhY21kcHJ0bXJAaW1wb3J0LmNhbGVuZGFyLmdvb2dsZS5jb20&color=%23039be5&color=%23f4511e&color=%230b8043&color=%233f51b5" ></iframe>
       </div>
     </Paper>




     <Text size="sm" c="dimmed" ta="center" mt="md" className="mobile-tip">
       <strong>Mobile Tip:</strong> For a better experience on small screens,{' '}
       <a href="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FDenver&showPrint=0&src=d2lsbGlhbS5jaGVzc2VyQGphamFncy5jb20&src=Y182N2JkYTA3ZDA5NDU0Y2ZkN2ExNzEyZjEzOWMxMTRmZTA1ZThlOGM1MjUxODJlMzdmMWU2MWE0N2NmZTkzNWQ3QGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&src=bjU3ZzFtYjA5OGQzazJyN25ubjA1ZHFhY21kcHJ0bXJAaW1wb3J0LmNhbGVuZGFyLmdvb2dsZS5jb20&color=%23039be5&color=%23f4511e&color=%230b8043&color=%233f51b5">
         open calendar in new tab
       </a>
     </Text>
   </Container>
 )
}




export default CalendarPage
