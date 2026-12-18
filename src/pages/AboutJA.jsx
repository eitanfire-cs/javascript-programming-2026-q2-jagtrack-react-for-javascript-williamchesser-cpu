import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import { Container, Title, Text, Card, Image, Grid, Badge, List, Stack, Divider } from '@mantine/core'

function AboutJA() {

    return ( 
    <Container>
    <div className="header">
        <Title order={2} mb="md">About Me</Title>
    <div>Jefferson Academy is a school of excellence that works to prepare students for college, develop their character through rigorous expectations, and support them to discover and surpass their potential. As the oldest charter school in Jeffco, we have had years to grow and excel in preparing students for life beyond high school. We are a close-knit community of young scholars who thrive in a challenging academic environment. By choosing JA, you will be a part of a community that feels like family, develops students with a strong work ethic and good character, provides a curriculum both rich in content and rigor, and has a staff devoted to providing the most innovative educational experiences to our students. The mission of Jefferson Academy is to help students attain their highest academic and character potential through an content rigor, education-rich school program. Jefferson Academy envisions a community of parents, teachers, students and educational and business leaders working together to create a learning environment that engenders growth in character, academic achievement, and the love of learning, resulting in responsible, productive citizens.</div>
</div>
 <Image
           src={tahoe}
           alt="My profile photo"
           h={250}
           w={450}
           fit="cover"
         />
</Container>

    )
    }
export default AboutJA
