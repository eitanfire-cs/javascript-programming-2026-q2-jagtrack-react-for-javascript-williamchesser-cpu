

import { Container, Title, Text, Card, Image, Grid, Badge, List, Stack, Divider } from '@mantine/core'
import './AboutPage.css'
import tahoe from './images/Tahoe123.avif'




function AboutPage() {
 return (
   <Container size="lg" py="xl">
     {/* Profile Section */}
     <Card shadow="sm" padding="lg" radius="md" withBorder className="profile-section">
       <Stack align="center" gap="md">
         <Image
           src={tahoe}
           alt="My profile photo"
           h={250}
           w={450}
           fit="cover"
         />
         <Title order={1}>Hank</Title>
         <Text size="lg" c="#ffe600">9th Grader At Jefferson Academy</Text>
       </Stack>
     </Card>




     {/* Add your other sections here! */}
     {/* Examples below - customize or replace completely */}




     <Divider my="xl" />




     {/* About Me Section */}
     <Card class = "weekday"shadow="sm" padding="lg" radius="md" withBorder bg="">
       <Title order={2} mb="md">About Me</Title>
       <Text>
         I thrive on a vibrant mix of outdoor adventure, creative hobbies, and great company. Whether I'm hitting the slopes for skiing, playing a fast-paced game of pickleball, soccer, or football, or diving into a swimming pool, I love staying active and playing sports. Indoors, I am curious and creative when it comes to carefully building intricate terrariums, unwinding with my favorite video games, challenging friends and family to board games, or relaxing with YouTube shorts all the while sipping an iced chai or matcha. At the heart of all these diverse interests is a deep appreciation for the people closest to me, making my family and friends the most important part of my world.
                </Text>
     </Card>




     <Divider my="xl" />




     {/* Goals Section */}
     <Card class = "weekday" shadow="sm" padding="lg" radius="md" withBorder>
       <Title order={2} mb="md">My Goals</Title>
       <List listStyleType="none"spacing="sm">
         <List.Item>Success</List.Item>
         <List.Item>Happiness</List.Item>
         <List.Item>Growth</List.Item>
       </List>
     </Card>




     {/* Continue adding sections... */}




   </Container>
 )
}




export default AboutPage
