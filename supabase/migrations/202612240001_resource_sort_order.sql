-- Preserve slide order independently for each presentation.
alter table public.resource_associations
  add column if not exists sort_order integer;

with ranked as (
  select presentation_id, resource_id,
         (row_number() over (partition by presentation_id order by resource_id) - 1)::integer as position
  from public.resource_associations
)
update public.resource_associations as association
set sort_order = ranked.position
from ranked
where association.presentation_id = ranked.presentation_id
  and association.resource_id = ranked.resource_id
  and association.sort_order is null;
