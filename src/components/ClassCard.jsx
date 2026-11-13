<Grid>
 {classes.map((classItem) => (
   <Grid.Col
     key={classItem.id}
     span={{ base: 12, sm: 6, lg: 3 }}
   >
     <ClassCard {...classItem} />
   </Grid.Col>
 ))}
</Grid>
