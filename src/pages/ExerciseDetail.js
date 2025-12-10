import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box } from "@mui/material";

import { getExerciseDetail, getRelatedExercises } from "../utils/fetchData";
import Detail from "../components/Detail";
import SimilarExercises from "../components/SimilarExercises";

const ExerciseDetail = () => {
  const { id } = useParams();
  const [exerciseDetail, setExerciseDetail] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const load = async () => {
      const detail = await getExerciseDetail(id);
      setExerciseDetail(detail);

      const rel = await getRelatedExercises(detail.relatedExerciseIds);
      setRelated(rel);
    };
    load();
  }, [id]);

  if (!exerciseDetail) return null;

  return (
    <Box mt="80px">
      <Detail exerciseDetail={exerciseDetail} />
      <SimilarExercises targetMuscleExercises={related} equipmentExercises={[]} />
    </Box>
  );
};

export default ExerciseDetail;
