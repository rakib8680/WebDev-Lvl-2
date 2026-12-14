


const DynamicRoute = async ({
  params,
  searchParams,
}: {
  params: Promise<{ productById: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  console.log(resolvedParams);
  console.log(resolvedSearchParams);
  return (
    <div>
      <h1 className="text-3xl text-slate-500 font-bold text-center">
        This is DynamicRoute component {resolvedParams.productById}
      </h1>
    </div>
  );
};

export default DynamicRoute;
