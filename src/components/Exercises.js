import React, { useEffect, useState } from "react";
import { Box, Stack, Typography, Pagination } from "@mui/material";
import { getAllExercises, filterByBodyPart } from "../utils/fetchData";
import ExerciseCard from "./ExerciseCard";
import Loader from "./Loader";

const Exercises = ({ exercises, setExercises, bodyPart }) => {
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    const load = async () => {
      const data =
        bodyPart === "all"
          ? await getAllExercises()
          : await filterByBodyPart(bodyPart);

      setExercises(data);
      setPage(1);
    };
    load();
  }, [bodyPart, setExercises]);

  const last = page * perPage;
  const first = last - perPage;
  const current = exercises.slice(first, last);

  const paginate = (_, value) => {
    setPage(value);
    window.scrollTo({ top: 1800, behavior: "smooth" });
  };

  if (!current.length) return <Loader />;

  return (
    <Box id="exercises" p="20px">
      <Typography variant="h4" fontWeight={700} mb="40px">
        Showing Exercises
      </Typography>

      <Stack direction="row" flexWrap="wrap" gap="40px" justifyContent="center">
        {current.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </Stack>

      <Stack mt="60px" alignItems="center">
        <Pagination
          count={Math.ceil(exercises.length / perPage)}
          page={page}
          onChange={paginate}
          shape="rounded"
        />
      </Stack>
    </Box>
  );
};

export default Exercises;
